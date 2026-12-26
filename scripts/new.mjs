#!/usr/bin/env node
// Usage:
//   pnpm new:post <slug> ["Title"]
//   pnpm new:project <slug> ["Name"]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [kind, slug, title = 'TODO title'] = process.argv.slice(2);

if (!['post', 'project'].includes(kind) || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('usage: node scripts/new.mjs <post|project> <kebab-case-slug> ["Title"]');
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const today = new Date().toISOString().slice(0, 10);
const quoted = JSON.stringify(title);

const templates = {
  post: {
    path: join(root, 'src/content/blog', `${slug}.mdx`),
    body: `---
title: ${quoted}
description: "TODO: 120-160자 요약"
pubDate: ${today}
category: Build Log # AI Workflow | Internal Tools | Construction Tech | GIS / CAD / DXF | Build Log | Postmortem
tags: []
draft: true # 게시할 때 false로 바꾸거나 이 줄을 지웁니다
---

## 문제

## 접근

## 결과

## 배운 점
`,
  },
  project: {
    path: join(root, 'src/content/projects', `${slug}.md`),
    body: `---
name: ${quoted}
summary: "TODO: 한 줄 요약"
category: Internal Tools # Internal Tools | GIS / CAD | Open Source | Public Work | Product
order: 50
featured: false
draft: true
visual: visual-system # visual-ai | visual-workflow | visual-cad | visual-sun | visual-rain | visual-system | visual-lilac
role: ""
period: ""
stack: []
problem: ""
approach: ""
outcome: ""
# repo: https://github.com/SupaKang/...
---
`,
  },
};

const { path, body } = templates[kind];
if (existsSync(path)) {
  console.error(`[error] already exists: ${path}`);
  process.exit(1);
}
mkdirSync(dirname(path), { recursive: true });
writeFileSync(path, body);
console.log(`[ok] created ${path}`);
console.log('next: pnpm dev 로 확인 (draft도 dev에서는 보입니다) -> draft 해제 -> git push');
