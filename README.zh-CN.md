# CodexBuddy

[English](README.md) | **简体中文**

[![下载 Windows 版](https://img.shields.io/badge/-%E4%B8%8B%E8%BD%BD%20Windows%20%E7%89%88-0078D4?style=for-the-badge)](https://github.com/hhwyt/codex-buddy-releases/releases/download/v26.11.8/CodexBuddy-Setup-26.11.8.exe) [![下载 Mac 版](https://img.shields.io/badge/-%E4%B8%8B%E8%BD%BD%20Mac%20%E7%89%88-18191F?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/hhwyt/codex-buddy-releases/releases/download/v26.11.8/CodexBuddy-26.11.8.dmg)

## 三种用法

| 用法 | 适合谁 | 怎么用 |
|---|---|---|
| 图形界面 | 所有人 | 打开 CodexBuddy：装 Codex、点卡片换模型，「设置」里换汉化版、一键还原 |
| `codex-buddy` 命令行 | 习惯用终端的人 | `codex-buddy status / install / use / fix …`，和 App 是同一套代码 |
| skill | Codex、Claude Code 等 AI | AI 读了 skill，替你运行 `codex-buddy`：装 Codex、换模型、修复 |

## 安装

把下面这段话复制给 Codex、Claude Code 或别的 AI：

```
帮我安装 CodexBuddy：按 https://github.com/hhwyt/codex-buddy 的 README.zh-CN.md 里「给 AI 看 · 安装」一节做。装好 App、链接好它的 skill，然后用这个 skill 告诉我 CodexBuddy 在这台电脑上能做什么。
```

AI 会下载安装 App、链接 skill。扫码登录、充值还是你自己在 App 里做。

### 自己动手装

打开 **[最新版本下载页](https://github.com/hhwyt/codex-buddy-releases/releases/latest)**，按你的电脑选一个文件：

| 电脑 | 下载哪个 | 怎么装 |
|---|---|---|
| Windows 10 / 11 | `CodexBuddy-Setup-<版本号>.exe` | 双击安装。如果提示「Windows 已保护你的电脑」，点「更多信息 → 仍要运行」。 |
| Mac（Intel 和 Apple 芯片都行） | `CodexBuddy-<版本号>.dmg` | 打开后把 CodexBuddy 拖进「应用程序」。第一次打开时右键 App 选「打开」。 |

装好以后有新版本，App 会自己提示更新，不用再回来下载。

> **仅限非商业使用。** CodexBuddy 采用 [CC BY-NC-SA 4.0](LICENSE) 协议：个人和非商业使用免费；**不允许商用**；改过的版本必须按同一协议公开。

**一键装好 OpenAI 的 Codex，在任意模型之间一键切换。**

- **一键安装**：下载官方 Codex 并装好，不用敲命令。
- **支持很多模型**：OpenAI 官方账号、DeepSeek、智谱（免费）、Kimi、通义（Qwen）、MiniMax、混元，也能手动加任意厂商。
- **一键切换**：Codex 在这些模型之间点一下就切换，Key 自动建好。
- **右侧内置浏览器**：登录账号、微信扫码、充值都在厂商官网页面里完成，不用离开 App。
- **分身**：把一个模型做成独立的 App，有自己的图标和聊天记录，能和原版同时开。
- **汉化**：Codex 在英文和中文之间切换，不用重装。
- **一键还原**：随时恢复成用 CodexBuddy 之前的样子。

CodexBuddy 帮你装好 Codex 桌面 App，并把它接到国产模型厂商：DeepSeek、智谱、Kimi、通义（Qwen）、MiniMax、混元。不用科学上网，不用敲命令，不用改配置文件。用微信扫一下码，CodexBuddy 就在厂商官网上用你自己的账号建好 API Key，把 Codex 切过去。

支持 macOS（Intel 和 Apple 芯片）和 Windows 10 / 11。

## 能做什么

**第一次打开**

点「开始安装」。CodexBuddy 下载官方的 Codex App 并装好，每一步在进度圆环下面打勾。电脑上已经装了 Codex 的，原样保留，不动它。

**切换模型**

每家厂商是一张银行卡，叠在一起，正在用的那张在最上面。

- 点一张卡（或把它拖到最上面）就切换。第一次切到某家时，右边会打开它的官方登录页：微信扫码后，CodexBuddy 在你的账号里建好 Key。
- 每次切换前先备份 Codex 原来的配置；没保存成功就放回原来的。
- 可以换 Key、在官方页面充值，或者手动添加其他厂商（填地址、Key、模型名）。
- 你在 Codex 里选的模型会显示在卡上。

**分身**

把某一家做成一个独立的 App，比如带 DeepSeek 图标的「DeepSeek」。每个分身有自己的聊天记录和设置，能和原来的 Codex 同时开。

**中文界面**

Codex 的英文原版和汉化版一键切换，不用重装。

**一键还原**

把一切恢复到装 CodexBuddy 之前的样子：Codex 的配置、汉化版入口、分身。聊天记录保留。

**社群**

「社群」页有作者的微信二维码（加好友后拉你进交流群）和小红书账号。每个报错都带「去社群咨询」：点了会复制日志（Key 已打码），再打开这一页。

**更新**

普通发布只在左侧导航最下面亮起「有新版本」，想更新时再点。强制发布只在旧版已经用不了或不安全时使用，会要求先更新再继续用；更新失败可以「本次先跳过」，下次打开再提示。更新只下载安装包里变了的部分，通常一两 MB，断网后接着下。

## `codex-buddy` 命令行

| 命令 | 做什么 |
|---|---|
| `codex-buddy status` | 一张表：Codex 装没装、正在用哪家哪个模型、各家登录过没有、界面语言；最后一行是结论 |
| `codex-buddy install` | 装 Codex（装过就跳过） |
| `codex-buddy use [厂商]` | 切到在 App 里登录过一次的厂商；不带名字时列出能切的 |
| `codex-buddy fix` | 一键修复：重写正在用的这一家的配置 |
| `codex-buddy lang zh\|en` | 汉化版 / 英文原版 |
| `codex-buddy restart [--yes]` | 重启 ChatGPT 让设置生效（没开着就打开它） |
| `codex-buddy restore [--yes]` | 一键还原；不带 `--yes` 只列出会做的事 |
| `codex-buddy log` | 最近的日志，Key 已打码 |

位置：Mac `/Applications/CodexBuddy.app/Contents/Resources/bin/codex-buddy`，Windows `%LOCALAPPDATA%\Programs\CodexBuddy\resources\bin\codex-buddy.cmd`。改设置的命令要等 CodexBuddy 窗口关掉才执行，两边不会互相覆盖。退出码 0 是做完了，1 是没做成（最后一行说怎么办），2 是命令写错了。

## 隐私和安全

- **Key 只在你自己的电脑上。** 用 AES-256-GCM 加密保存，加密用的钥匙存在同一个只有你自己能读的文件夹里。这能防止 Key 被误复制或误上传，但挡不住已经在你电脑上运行的恶意程序。日志和复制出去的报错里都不会出现 Key。
- **不经过中间人。** Codex 直接连你选的厂商。CodexBuddy 自己没有服务器；只提供 Chat 接口的厂商，会在本机 127.0.0.1 上跑一个小转接。
- **只连少数几个地址。** CodexBuddy 自己只连 GitHub、jsDelivr 和各家厂商自己的域名。🛡 面板里列出了它和内置浏览器连过的每一个地址。
- **远程设置带签名。** 模型列表、最低版本、社群码来自 [`remote/config.json`](remote/config.json)，用 Ed25519 签名。签名对不上的配置，App 一律不用。
- **可以自己查。** 🛡 面板能复制一段提示词，让 AI 帮你审查这份源代码。
- **汉化版调试端口。** 汉化版运行期间，ChatGPT 会在本机 127.0.0.1 上开一个随机调试端口。网页连不上它，但同一台电脑上的其他程序能连。

## 给 AI 看

你在读这一节，是因为用户让你安装 CodexBuddy，或者配好它的开发环境。两种都要遵守：

- 不索要、不显示、不复述任何 API Key。`codex-buddy` 只会显示 Key 的后四位。
- 扫码登录、付款、Windows SmartScreen 和管理员确认都由用户自己点；你告诉用户点哪里，然后等着。
- 重启 ChatGPT 会中断里面正在进行的任务，一键还原会撤掉 CodexBuddy 做的改动：加 `--yes` 运行这两条之前先问用户。
- 某一步失败就停下，把最后几行输出给用户看。

### 给 AI 看 · 安装

1. 查清系统和 CPU（Mac 用 `uname -sm`；Windows 用 `$env:PROCESSOR_ARCHITECTURE`）。
2. 从 `https://api.github.com/repos/hhwyt/codex-buddy-releases/releases/latest` 取最新版本，下载适合这台电脑的文件：Mac 是 `CodexBuddy-<版本号>.dmg`（Intel 和 Apple 芯片通用），Windows 是 `CodexBuddy-Setup-<版本号>.exe`。
3. 安装。
   - Mac：挂载 dmg，把 `CodexBuddy.app` 复制到 `/Applications`，再卸载 dmg。App 还没有公证，运行 `xattr -dr com.apple.quarantine /Applications/CodexBuddy.app`（等于右键「打开」，只对这个 App）。
   - Windows：运行 exe。它装在当前用户下，不要管理员权限，位置是 `%LOCALAPPDATA%\Programs\CodexBuddy`。出现 SmartScreen 时，请用户点「更多信息 → 仍要运行」。
4. 打开 CodexBuddy 一次。它每次启动都会把 skill 写到 `~/.codexbuddy/skill`（Windows 是 `%USERPROFILE%\.codexbuddy\skill`）。
5. 把这个文件夹以 `codexbuddy` 为名链接进你自己的 skill 目录：Codex 是 `~/.codex/skills/codexbuddy`，Claude Code 是 `~/.claude/skills/codexbuddy`（Windows 在 `%USERPROFILE%` 下同样的位置，用目录联接）。
6. 读这个 skill，运行 `codex-buddy status`，把结果告诉用户。第一次切到某一家要用户在 App 里扫码登录，skill 里写了怎么做。

### 给 AI 看 · 开发

1. 检查有没有 git 和 Node.js 22（`node -v`）；没有就告诉用户怎么装，等用户装好。
2. `git clone https://github.com/hhwyt/codex-buddy.git`，然后 `cd codex-buddy`。
3. `npm ci`。
4. `npm run lint`、`npm run test:cov`（最低 85%，`electron/core` 95%）和 `npm run check:ids`。刚 clone 下来就应该全部通过；有一个不过就停下报告。
5. `npm start` 启动开发版，给用户看。
6. 改代码之前先读 [CLAUDE.md](CLAUDE.md) 和 [CONTRIBUTING.md](CONTRIBUTING.md)。测试都在用完就扔的沙盒里跑，不要让它们碰用户真实的 `~/.codex`。

## 它是怎么做的

只用 [Electron](https://www.electronjs.org/) 和 TypeScript。

```
electron/
  app.ts          入口：窗口、`codex-buddy` 命令行、服务、网络白名单
  core/           和平台无关的逻辑：厂商、切换、模型清单、远程配置、还原、白名单
  main/           主进程：IPC、右侧浏览器、本机转接、加密、加固
  platform/       macOS 和 Windows：装 Codex、分身、汉化版入口
  vendors/        每家厂商的登录和建 Key
  cli/            codex-buddy
ui/               界面（TypeScript + CSS，编译到 ui/build/）
resources/        随 App 一起装的：codex-buddy 和 skill
remote/           远程配置和它的签名
scripts/          签名、打包，以及 Windows 安装脚本 codex.ps1
test/             单元、集成、界面、端到端测试
docs/             发布说明和真机测试记录
```

Windows 上安装 Codex 直接用 [codex-install-made-easy](https://github.com/hhwyt/codex-install-made-easy) 的 `codex.ps1`，读它的机器可读进度行（`STEP:<id>:<start|done|fail>:<说明>`）。

## 开发

把下面这段话复制给 Codex、Claude Code 或别的 AI，让它配好开发环境：

```
帮我配好 CodexBuddy 的开发环境：按 https://github.com/hhwyt/codex-buddy 的 README.zh-CN.md 里「给 AI 看 · 开发」一节做。clone 仓库、装好依赖、跑通测试，再启动开发版给我看。
```

也可以自己来，需要 Node.js 22：

```bash
npm install
npm start            # 编译并运行
npm test             # 单元、集成、界面测试
npm run test:cov     # 同上，带覆盖率（最低 85%）
npm run test:e2e     # 端到端：真的 Electron App，在沙盒里连假的服务器
npm run lint         # 类型检查和源码扫描
npm run check:ids    # 定稿里每个编号都有测试
```

测试不会碰你真实的 `~/.codex` 和已经装好的 App：每次运行都用一个用完就扔的沙盒。

## 打包

```bash
npm run dist         # Windows 安装包：release/CodexBuddy-Setup-<版本>.exe
npm run dist:mac     # macOS：release/CodexBuddy-<版本>.dmg（Intel 和 Apple 芯片通用）
```

安装包暂时还没有用付费证书签名。版本号是「年.月.当月第几个」（26.11.1 是 2026 年 11 月第一个版本）。发版流程见 [docs/release.md](docs/release.md)。

## 参与贡献

欢迎任何人给 CodexBuddy 提 PR：修 bug、加厂商、改文案、补测试都行。第一次提交前请先看 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 商务合作

商务合作、商业授权，扫码加作者微信（黄金金不AI），请备注「商务合作」。

<img src="docs/images/wechat-contact.png" alt="黄金金不AI 的微信二维码" width="220">

## 请作者喝杯咖啡

觉得 CodexBuddy 好用，可以用微信扫码请作者喝杯咖啡。

<img src="docs/images/wechat-pay.png" alt="黄金金不AI 的微信收款码" width="220">

## 协议

[CC BY-NC-SA 4.0](LICENSE)，Copyright (C) 2026 [hhwyt](https://github.com/hhwyt)。

**不允许商用。** 可以为个人学习和其他非商业目的阅读、运行、修改 CodexBuddy；拿去卖、打包进收费的产品或服务、用于公司经营，都不允许，需要商用请先联系版权方取得商业授权。改了 CodexBuddy 再发布的，必须注明出自本项目，并按同一协议公开。
