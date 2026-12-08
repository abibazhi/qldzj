// ============================================================
// verify_home_perf.mjs
// 首页性能约定的机器断言：背景音乐不得在用户交互前预下载/自动播放。
//
// 约定来源：openspec/changes/lazy-load-bg-music/specs/index-page/spec.md
// 覆盖产物：index.html（由 gen_index.mjs 生成）、idx.html（手写）
//
// 运行：node back/tools/verify_home_perf.mjs
// 退出码：0=全部通过；1=存在失败（逐条列出）
// ============================================================
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const files = ['index.html', 'idx.html'];

const failures = [];
let checkCount = 0;
function check(name, cond, detail = '') {
  checkCount++;
  if (cond !== true) failures.push(`✗ ${name}${detail ? ' —— ' + detail : ''}`);
}

for (const file of files) {
  const html = readFileSync(join(root, file), 'utf8');
  const hasAudio = /<audio\b/i.test(html);

  check(`${file}: 音频不得使用 preload="auto"`,
    !/<audio\b[^>]*\bpreload\s*=\s*["']auto["']/i.test(html));
  check(`${file}: 音频存在时必须声明 preload="none"`,
    !hasAudio || /<audio\b[^>]*\bpreload\s*=\s*["']none["']/i.test(html));
  check(`${file}: 音频不得带 autoplay 属性`,
    !/<audio\b[^>]*\bautoplay\b/i.test(html));
  check(`${file}: 不得在页面 load 时自动调用 audio.play()`,
    !/addEventListener\(\s*["']load["'][\s\S]{0,400}?audio\.play\s*\(/.test(html));
}

console.log('—— 结果 ——');
if (failures.length === 0) {
  console.log(`✅ 首页音频约定通过（共 ${checkCount} 项断言）。`);
} else {
  console.log(`❌ ${failures.length}/${checkCount} 项失败：`);
  failures.forEach((f) => console.log('  ' + f));
  process.exit(1);
}
