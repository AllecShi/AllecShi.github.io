// 由 sites.js 生成 README.md：node build.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const SITES = require('./sites.js');

const lines = [
  '# 讲义索引',
  '',
  '在线索引：**https://allecshi.github.io/**',
  '',
  '发布在 GitHub Pages 上的全部自学讲义。点章节名直接进入对应页面。',
  '',
];
for (const s of SITES) {
  lines.push(`## [${s.title}](${s.url})`, '', `${s.sub}　·　[GitHub 仓库](${s.repo})`, '', s.desc, '');
  if (s.chapters.length) {
    lines.push('| 章节 | 页面 |', '|---|---|');
    for (const c of s.chapters) lines.push(`| ${c.label} | [${c.title}](${s.url}${c.file}) |`);
    lines.push('');
  }
}
lines.push(
  '## 维护方式',
  '',
  '- 讲义登记表是 `sites.js`，网页 `index.html` 和本 README 都从它读取。',
  '- 新增讲义或章节：在 `sites.js` 里加一项，运行 `node build.mjs` 重新生成 README，再推送到 `main`。',
  '- 首页的 3D 星际旅程源码在 `src/scene.js`（three.js），一镜到底：每门课程是一个星系航段（冲出星门→回望→行星全貌→穿越星环→低空掠过地表→贴近下一个星门或黑洞吸积盘→三维虫洞），航段之间用虫洞连接。行星外观和入口方式分别来自 `PLANETS`、`GATES` 两张模板表，要加新花样就往表里加一项。不要给 EffectComposer 用 MSAA 渲染目标，真机显卡会空白。改动后先 `npm install`，再 `npm run build` 打包成 `assets/scene.js`（同时重新生成 README）；只改 `sites.js` 不需要重新打包，新课程会自动进入轮换和站点按钮。',
  '- 字体 Orbitron、JetBrains Mono 以 OFL 许可随仓库分发（`assets/fonts/`）；three.js 为 MIT 许可。',
  '- 本仓库名为 `AllecShi.github.io`，占用根地址 `https://allecshi.github.io/`。各讲义仓库仍在各自的子路径下发布，本仓库里不要建与讲义仓库同名的顶层目录，否则会遮住对应讲义。',
  '',
);
writeFileSync(new URL('./README.md', import.meta.url), lines.join('\n'));
console.log('README.md written:', SITES.length, 'sites');
