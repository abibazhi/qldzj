// ============================================================
// gen_mapping_split.mjs
// 从唯一真源 js/mapping.json 生成按册拆分的映射文件。
//
// 输入：
//   js/mapping.json             真源，结构 {卷: {pages, catalog, page0?}}
//   data/cache/page_counts.json 册页数（索引 1..168 对应 001..168）
//
// 输出：
//   data/mapping/001.json … 169.json  每册自包含文件
//   data/mapping/catalog.json         全部册的 catalog + page0 汇总
//
// 运行：
//   node back/tools/gen_mapping_split.mjs --dry  生成到临时目录并对比，不写正式文件
//   node back/tools/gen_mapping_split.mjs        写正式文件
//   --dry 发现差异时以非零退出码结束。
// ============================================================
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const sourcePath = join(root, 'js', 'mapping.json');
const pageCountsPath = join(root, 'data', 'cache', 'page_counts.json');
const outDir = join(root, 'data', 'mapping');
const dryDir = join(root, 'back', 'tools', '.gen_tmp_mapping');
const dry = process.argv.includes('--dry');
const VOLS = Array.from({ length: 169 }, (_, i) => String(i + 1).padStart(3, '0'));
const ERRATUM_PAGES = 62; // 第 169 册勘误表固定 62 页

function fail(message) {
  console.error(`✗ ${message}`);
  process.exitCode = 1;
}

function assertStringId(id, where) {
  if (typeof id !== 'string' || id.trim() === '') {
    fail(`${where}: 映射 ID 必须是非空字符串，实际为 ${JSON.stringify(id)}`);
    return false;
  }
  return true;
}

function readJson(path, label) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    fail(`${label} 无法解析：${path}（${e.message}）`);
    return null;
  }
}

// 生成期望的文件内容：{ 相对路径: 文本 }
function buildExpected(mapping, pageCounts) {
  const expected = {};

  const mappingKeys = Object.keys(mapping).sort((a, b) => Number(a) - Number(b));
  if (mappingKeys.length !== VOLS.length) {
    fail(`真源卷数应为 ${VOLS.length}，实际 ${mappingKeys.length}`);
  }
  for (const vol of VOLS) {
    if (!mappingKeys.includes(vol)) fail(`真源缺少卷 ${vol}`);
  }
  for (const key of mappingKeys) {
    if (!/^\d{3}$/.test(key)) fail(`真源存在非法卷号：${JSON.stringify(key)}`);
  }

  // 页数：001..168 来自 page_counts[1..168]；169 是勘误表固定 62 页
  const pageCountsOk = Array.isArray(pageCounts) && pageCounts.length >= 169;
  if (!pageCountsOk) fail(`page_counts.json 结构异常：期望至少 169 项`);

  for (const vol of VOLS) {
    const entry = mapping[vol];
    if (!entry || typeof entry !== 'object') {
      fail(`卷 ${vol} 不是对象`);
      continue;
    }

    if (!Array.isArray(entry.pages)) {
      fail(`卷 ${vol}.pages 不是数组`);
      continue;
    }
    if (!Array.isArray(entry.catalog)) {
      fail(`卷 ${vol}.catalog 不是数组`);
      continue;
    }

    const expectedPages = vol === '169' ? ERRATUM_PAGES : pageCountsOk ? pageCounts[Number(vol)] : null;
    if (expectedPages === undefined || expectedPages === null) {
      fail(`卷 ${vol} 缺少可用的页数基准`);
    } else if (entry.pages.length !== expectedPages) {
      fail(`卷 ${vol}.pages 长度应为 ${expectedPages}，实际 ${entry.pages.length}`);
    }

    if (entry.page0 !== undefined && vol !== '001') {
      fail(`卷 ${vol} 不应有 page0（仅 001 允许）`);
    }

    entry.pages.forEach((id, i) => assertStringId(id, `${vol}.pages[${i}]`));
    entry.catalog.forEach((id, i) => assertStringId(id, `${vol}.catalog[${i}]`));
    if (entry.page0 !== undefined) assertStringId(entry.page0, `${vol}.page0`);

    const perVol = {
      vol,
      pages: entry.pages,
      catalog: entry.catalog,
    };
    if (entry.page0 !== undefined) perVol.page0 = entry.page0;
    expected[`${vol}.json`] = `${JSON.stringify(perVol)}\n`;
  }

  const catalog = {};
  for (const vol of VOLS) {
    const entry = mapping[vol] || {};
    const item = { catalog: Array.isArray(entry.catalog) ? entry.catalog : [] };
    if (entry.page0 !== undefined) item.page0 = entry.page0;
    catalog[vol] = item;
  }
  expected['catalog.json'] = `${JSON.stringify(catalog)}\n`;

  return expected;
}

function isManagedFile(name) {
  return name === 'catalog.json' || /^\d{3}\.json$/.test(name);
}

function writeAll(dir, expected) {
  mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(expected)) {
    writeFileSync(join(dir, name), text, 'utf8');
  }
  // 清理不再需要的旧册文件；README 等其他文件不动
  for (const name of readdirSync(dir)) {
    if (isManagedFile(name) && !(name in expected)) {
      rmSync(join(dir, name));
    }
  }
}

function compareDirs(actualDir, expected) {
  const diffs = [];
  if (!existsSync(actualDir)) {
    diffs.push(`输出目录不存在：${actualDir}`);
  } else {
    const actualNames = new Set(readdirSync(actualDir).filter(isManagedFile));
    for (const name of Object.keys(expected)) {
      if (!actualNames.has(name)) {
        diffs.push(`缺少 ${name}`);
        continue;
      }
      const actual = readFileSync(join(actualDir, name), 'utf8');
      if (actual !== expected[name]) diffs.push(`内容不同 ${name}`);
    }
    for (const name of actualNames) {
      if (!(name in expected)) diffs.push(`多余 ${name}`);
    }
  }
  return diffs;
}

function main() {
  const mapping = readJson(sourcePath, '真源');
  const pageCounts = readJson(pageCountsPath, '页数基准');
  if (!mapping || !pageCounts) return;

  const expected = buildExpected(mapping, pageCounts);
  if (process.exitCode) return;

  const totalNames = Object.keys(expected);
  if (dry) {
    writeAll(dryDir, expected);
    const diffs = compareDirs(outDir, expected);
    if (diffs.length) {
      console.error(`✗ --dry 发现 ${diffs.length} 处差异（真源与生成物不同步）：`);
      diffs.slice(0, 30).forEach((d) => console.error(`  - ${d}`));
      if (diffs.length > 30) console.error(`  ... 其余 ${diffs.length - 30} 处省略`);
      process.exitCode = 1;
      return;
    }
    console.log(`✅ --dry 一致：${totalNames.length} 个文件（${outDir}）`);
    return;
  }

  writeAll(outDir, expected);
  console.log(`✅ 已生成 ${totalNames.length} 个文件到 ${outDir}`);
}

main();
