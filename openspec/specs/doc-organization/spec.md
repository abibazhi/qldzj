# doc-organization Specification

## Purpose

规定站点三类文件的归属：数据类（真源、生成物、特例总账）、发布文档（面向读者的说明页）与研究文档（素材与未定稿）各归其位，研究材料不进入发布目录。

## Requirements

### Requirement: 三类文件的归属
文档与数据 SHALL 按用途分为三类：数据类（站点运行与索引核对依赖的真源、生成物、特例总账）、发布文档（面向读者的说明页）、研究文档（素材与未定稿）。研究文档与原始素材 SHALL 放在 `research/`，SHALL NOT 放在 `docs/`。

#### Scenario: 新增一篇研究笔记
- **WHEN** 维护者新增研究笔记或素材
- **THEN** 文件放在 `research/` 下，不进入 `docs/`
