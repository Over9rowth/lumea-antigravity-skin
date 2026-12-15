# 浮光 · Lumea (Antigravity 极简极光双境皮肤)

一套**完全独立、零第三方依赖、纯 MIT 协议开源**的 Google Antigravity 双境视觉皮肤、四层中西文字体排版、无损中文界面汉化、本地实时性能遥测与 **26 周每日 Token 用量热力图看板**工具。

> **设计哲学**：摒弃浮夸的霓虹彩块与杂乱装饰。暗境是深邃纯黑中静静流淌的极光丝线与柔和浅玉绿重点排版；浅境是晨曦淡蓝/淡紫/暖金渐变外框托起的清透纯白卡片与浅冰蓝重点排版；所有胶囊与按钮回归极简克制的单色与苹果风悬浮质感。

---

## 📸 效果预览

### ☀️ 浮光晨露（浅色主题）
![Lumea 浮光晨露浅色主题](docs/screenshots/lumea-light.png)

### 🌙 深渊极光丝（深色主题）
![Lumea 深渊极光丝深色主题](docs/screenshots/lumea-dark.png)

### 🌌 内嵌星云推理强度滑块 & 档位同步配色
![Lumea 内嵌星云推理强度滑块](docs/screenshots/lumea-effort-slider.png)

---

## ✨ 核心特性

### 1. 深浅双境美学（克制而惊艳）
- **🌙 极夜 · 深渊极光丝（Void Aurora）**
  - 极为深邃的纯渊黑底幕（`#020204`）+ 背景缓缓流淌的纤细**极光丝绸光带**（窗口切后台或关闭「流丝」即自动停帧 0% CPU）；
  - 完整重绘深色代码块语法高亮（`--syntax-*` & `--editor-diff-*`），消除原生暗底黑字缺陷；
  - 对话加粗重点与行内代码采用温和护眼的**浅玉绿**，顶部主框配以居中 `1px` 极光细丝。
- **☀️ 晨露 · 浮光晨露（Dawn Pearl）**
  - 淡蓝 / 淡鸢尾 / 暖香槟晨曦渐变外框与无缝透明侧栏，托起清澈洁白的主阅读卡片；
  - 对话加粗重点与行内代码采用清雅**浅冰蓝**，左下角中控坞采用苹果风白玉分段胶囊，通透轻盈。
- **🪟 无缝窗口标题栏同步**
  - 自动调用 Electron 原生 `titleBarOverlay` 透明同步，消除 Windows 顶部控制区突兀白块，卸载时无损还原。

### 2. 侧栏极简中控坞 & 全局快捷键
紧贴侧栏底部设置键上方，一键控制全部高频偏好（自动持久化至 `localStorage`）：
- **极夜 / 晨露**：秒切深浅双境（全局快捷键 **`Alt + Shift + D`**）
- **流丝**：一键开关极光流丝与 `1.5px` 镂空流光聚焦边框
- **用量**：一键打开 **每日 Token 用量日历热力图看板**（全局快捷键 **`Alt + Shift + T`**）
- **黑体 / 宋体** & **`A- / A+`**：实时切换现代黑体/宋体与 `13px–18px` 阅读字号
- **体验自愈**：自动修复 `Ctrl/Cmd + - / = / 0` 缩放快捷键与系统设置弹窗路由死锁。

### 3. 本地实时性能遥测微胶囊 + 每日 Token 用量热力图看板
只读解析本地 `~/.gemini/antigravity/conversations/*.db` 的 `gen_metadata` 与 `steps` 时间戳（增量按 `mtime:size` 缓存，零网络上传）：
- **输入框双弧 Gemini 5h / 周额度仪**：上弧为 5 小时剩余额度（青蓝冷光）、下弧为每周剩余额度（星云紫金），均从左向右展示、低于 20% 自动预警；采用**零网络请求被动读屏校准 + 本地 SQLite 滚动跟进**，零封号风险；
- **输入框底部实时遥测胶囊**：`tok/s` · `TTFT` · 上下文水位细轨 `%` · 本轮输出 `Out`（4 档防挤压响应式，悬停展开完整详单，点击直达用量看板）；
- **26 周 GitHub 风格日历热力图看板**：
  - 支持 **全部 / 净消耗 / 仅输出** 三口径切换；
  - 4 张核心 KPI 卡片（今日用量与预算进度、近 7 天、近 30 天、全库累计与连续使用天数）；
  - 点击任意日期方块查看单日明细与 **模型用量拆分**（当日 / 近 7 天 / 近 30 天 / 全库）；
  - 支持自定义 **每日 Token 预算上限**（超预算红框高亮）与 **一键导出 CSV**。

### 4. 四层中西文字体、KaTeX 公式保护与无损汉化
- UI 控件：`Anthropic Sans` + `Noto Sans SC` + `MiSans` + `Segoe UI Variable`
- 对话正文：`Anthropic Sans / Serif` + `Noto Sans / Serif SC`，严格保护 `.katex` 原生公式排版
- 代码与数字：`Cascadia Mono` + `Anthropic Mono`（`tabular-nums` 等宽对齐）
- 内置 1,226 条通用 UI 与 Skill 中文词典，`WeakMap` 可逆还原，严格隔离正文、代码、输入区与公式。

---

## 🚀 一键安装与常用命令

前置要求：**Node.js `>= 22.0.0`**（推荐 `>= 22.13.0` 以启用内置 `node:sqlite` 实时遥测与用量看板）。

```bash
git clone https://github.com/Over9rowth/lumea-antigravity-skin.git
cd lumea-antigravity-skin
node cli.mjs install
node cli.mjs verify
```

| 命令 | 说明 |
| :--- | :--- |
| `node cli.mjs install` | 安装至 `~/.gemini/lumea-skin`，配置调试端口与开机自启（零对话钩子、不占上下文），并和平停用冲突皮肤守护 |
| `node cli.mjs update` | 立即从 GitHub 拉取 `manifest.json` 校验 SHA-256 并热更新（支持 `--check` 仅检查、`--force` 强制同步） |
| `node cli.mjs autoupdate on\|off` | 开启或关闭后台自动静默热更新（默认每 6 小时检查一次，零 GitHub API 限流，自动保留本地偏好） |
| `node cli.mjs verify` | 立即向已打开的 Antigravity 窗口注入并输出实时验收状态 |
| `node cli.mjs mode dark\|light\|auto` | 命令行切换极夜 / 晨露 / 跟随系统模式 |
| `node cli.mjs font sans\|serif` | 命令行切换黑体 / 宋体阅读排版 |
| `node cli.mjs fx on\|off` | 命令行开关极光流丝动效 |
| `node cli.mjs doctor` | 检查版本号、更新状态、Node 版本、`node:sqlite`、守护进程与 CDP 端口连通性 |
| `node cli.mjs release [patch\|minor\|major]` | 维护者发版辅助：递增版本号并重新计算全部核心文件的 SHA-256 写入 `manifest.json` |
| `node cli.mjs uninstall` | 停用注入并无损还原窗口原貌，同时清理开机自启与历史残留钩子 |

---

## 📁 项目结构

```text
lumea-antigravity-skin/
├── cli.mjs          # 一键安装、热更新、验证、快捷配置、自检、发版与无损卸载 CLI
├── config.json      # 全局默认配置、自动更新策略与功能模块开关
├── manifest.json    # 发布版本号与全部核心文件 SHA-256 校验清单
├── src/
│   ├── daemon.mjs   # 零依赖 CDP 守护进程、后台定时静默热更新、node:sqlite 遥测与每日 Token 增量聚合
│   ├── updater.mjs  # 零依赖 manifest 拉取、双源回退与 SHA-256 完整性校验引擎
│   ├── runtime.js   # 渲染引擎（极光丝、中控坞、遥测胶囊、热力图看板、快捷键、WeakMap 汉化）
│   ├── theme.css    # 深渊极光丝（Dark）& 浮光晨露（Light）双境样式、深色语法高亮与看板样式
│   └── i18n.json    # 纯净通用中文界面与常见 Skill 词典
├── LICENSE          # MIT License
└── README.md
```

---

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源。
