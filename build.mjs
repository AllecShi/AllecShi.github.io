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
  '点击课程名打开讲义首页，或从表格直接进入章节、练习和复习资料。',
  '',
];
for (const s of SITES) {
  const files = new Set();
  for (const {file} of s.chapters) {
    if (files.has(file)) throw new Error(`${s.id} 的章节链接重复 ${file}`);
    files.add(file);
  }
  lines.push(`## [${s.title}](${s.url})`, '', `${s.sub}　·　[GitHub 仓库](${s.repo})`, '', s.desc, '');
  if (s.chapters.length) {
    lines.push('| 入口 | 内容 |', '|---|---|');
    for (const c of s.chapters) lines.push(`| ${c.label} | [${c.title}](${s.url}${c.file}) |`);
    lines.push('');
  }
}
lines.push(
  '## 维护方式',
  '- 金工实习 B 的在线预览位于 previews/metalwork/。同步五章讲义、题库索引、模拟测试与网页依赖。保留原件和私人批注的本地版本不发布。',
  '- 模拟电子技术基础的公开预览位于 previews/analog/。只同步讲义页面、配套脚本和样式、公式字体及正文引用的课件图。原始课件、录音录像、原始转写和播放地址不在预览范围内。旧路径 analog/ 只作跳转，保留章节和小节锚点。',
  '- 概率论与数理统计 B 的在线预览位于 previews/probability/。更新时仅同步发布版首页、登记表中列出的 HTML 页面及其依赖的脚本、样式和公式字体。保留原仓库的访问设置，勿加入原始教材、试卷或答案文件。',
  '',
  '- 讲义登记表是 `sites.js`，网页 `index.html` 和本 README 都从它读取。',
  '- 新增讲义或章节：在 `sites.js` 里加一项，运行 `node build.mjs` 重新生成 README，再推送到 `main`。',
  '- 首页由 Three.js 实时渲染。航线和镜头在 `src/scene.js`，行星、星环与引力透镜在 `src/space.js`，三维通道与粒子轨迹在 `src/passage.js`，空间站在 `src/station.js`。新课程按顺序循环使用 `SCRIPTS`，站点简称可在 `SHORT` 设置。无 WebGL 时显示 `assets/orbit.jpg`，仍可检索和打开讲义。',
  '- 点「开启声音」播放配乐和飞行音效。音轨存放在 `assets/audio/`，由 `src/audio.js` 根据镜头位置和飞行阶段混音。暂停、切换标签页或滚过首屏会同步暂停音频。点「有声穿越虫洞」直接体验跃迁。手动关闭声音后，穿越按钮会保持静音。按 Esc 可恢复首页布局。',
  '- 首次构建先执行 `npm ci`。改动场景后运行 `npm run build`，将 `assets/scene.js` 与静态资源一同发布。只改 `sites.js` 时执行 `node build.mjs` 即可。为兼容 D3D11，EffectComposer 的渲染目标保持关闭 MSAA。',
  '- 字体 Orbitron、JetBrains Mono 以 OFL 许可随仓库分发（`assets/fonts/`）；three.js 为 MIT 许可。',
  '- 本仓库名为 `AllecShi.github.io`，占用根地址 `https://allecshi.github.io/`。采用独立 Pages 的课程保留各自子路径，不要用同名顶层目录遮盖仍在发布的项目。',
  '',
);
writeFileSync(new URL('./README.md', import.meta.url), lines.join('\n'));
console.log('README.md written:', SITES.length, 'sites');
