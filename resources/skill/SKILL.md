---
name: codexbuddy
description: 用 CodexBuddy 替用户装好 Codex（ChatGPT 桌面 App）、把它切到 DeepSeek、智谱（免费）、Kimi、Qwen、MiniMax、混元或 OpenAI 官方账号，换汉化版 / 英文原版，Codex 用不了时修复，以及一键还原。用户说「帮我装 Codex / 切到 DeepSeek / 现在用的哪个模型 / Codex 用不了了 / 换成中文 / 还原 CodexBuddy」时使用。
---

# CodexBuddy

CodexBuddy 是用户电脑上的桌面 App。这个 skill 随 App 一起装在 `~/.codexbuddy/skill/`（Windows：`%USERPROFILE%\.codexbuddy\skill\`），每次打开 App 都会更新成和 App 一致的版本。所有操作都通过 App 自带的命令行 `codex-buddy` 完成：

- Mac：`/Applications/CodexBuddy.app/Contents/Resources/bin/codex-buddy`
- Windows：`%LOCALAPPDATA%\Programs\CodexBuddy\resources\bin\codex-buddy.cmd`

下文写作 `codex-buddy`。ChatGPT 桌面 App 就是 Codex，跟用户说话时叫它 ChatGPT。

## 你要遵守

1. **改设置的命令要先关掉 CodexBuddy 窗口。** `install`、`use <厂商>`、`fix`、`lang`、`restore --yes` 在 CodexBuddy 开着时不执行，输出会说「先请用户退出 CodexBuddy」。照做，等用户说关了再运行。
2. **扫码登录、充值只有用户本人能做，都在 CodexBuddy 里。** 某家第一次用要在 CodexBuddy 里点它的卡扫码；你只告诉用户点哪里，不替用户付钱。
3. **不索要、不显示、不复述任何 Key。** `codex-buddy` 的输出里 Key 只有尾号；不要让用户把 Key 发进对话。
4. **重启 ChatGPT、一键还原之前先问用户。** 不带 `--yes` 时 `codex-buddy` 只说会发生什么；用户同意后再加 `--yes` 运行。重启会中断 ChatGPT 里正在进行的任务。
5. **每一步看输出的最后一行**：那是结论，照它做。失败就停下，把最后几行原样告诉用户，并提醒可以在 CodexBuddy 的「社群」页咨询。

## 开始之前：你的运行权限

`codex-buddy` 要联网、改用户主目录下 Codex 的配置、打开 ChatGPT。你如果运行在沙箱里（比如 Codex 的默认权限），这些会失败：

- 开始前告诉用户：接下来会请求「在沙箱外运行」，每次要点批准；也可以先把权限切到「完全访问」，做完再切回来。让用户选一种。
- 运行 `codex-buddy` 一律直接申请在沙箱外运行，不要先在沙箱里试。
- 报 `Operation not permitted`、连不上网时，先想到是沙箱，申请在沙箱外重跑。

## 命令

| 命令 | 做什么 |
|---|---|
| `codex-buddy status` | 一张表：Codex 装没装、正在用哪家哪个模型、各家登录过没有、界面语言、要不要重启 ChatGPT |
| `codex-buddy install` | 装 Codex（装过就跳过） |
| `codex-buddy use` | 列出能切的厂商：第一列是名字，后面是有没有登录过 |
| `codex-buddy use <厂商>` | 切到这一家：先备份现在的配置，再写新配置；没写成就放回原来的 |
| `codex-buddy fix` | 一键修复：重写正在用的这一家的配置 |
| `codex-buddy lang zh` / `lang en` | 汉化版 / 英文原版 |
| `codex-buddy restart` | 让设置生效：ChatGPT 开着就重启（要 `--yes`），没开着就打开 |
| `codex-buddy restore` | 列出一键还原会做的事；`--yes` 才真的还原，聊天记录保留 |
| `codex-buddy log` | 最近的日志，Key 已打码，查问题时看 |

厂商的名字：`deepseek`、`zhipu`（智谱，有免费模型）、`kimi`、`qwen`、`minimax`、`hunyuan`、`openai`（OpenAI 官方账号）；用户在 CodexBuddy 里加过的其他厂商以 `custom-` 开头，`codex-buddy use` 会列出来。

## 第一次用

1. `codex-buddy status`。CodexBuddy 要联网才能用；结论说要升级，就请用户打开 CodexBuddy 点「立即升级」。
2. 没装 Codex：`codex-buddy install`。
3. 问用户想用哪一家。没想法就推荐智谱，有免费模型。
4. `codex-buddy use <厂商>`。这一家没登录过时，结论会说请用户在 CodexBuddy 里点这张卡扫码：请用户打开 CodexBuddy 完成（扫码成功后 App 自己会切过去），再关掉 CodexBuddy，运行 `codex-buddy status` 确认。`openai` 会在系统浏览器里打开 OpenAI 登录页，等用户登录完。
5. 结论说要重启 ChatGPT：先问用户，同意后 `codex-buddy restart --yes`；ChatGPT 没开着就 `codex-buddy restart` 打开它。

## 日常

- 用户问现在用的是哪个模型：`codex-buddy status`。同一家里换模型在 ChatGPT 自己的模型菜单里换，不用 CodexBuddy。
- 换一家：`codex-buddy use <厂商>`，再按结论重启或打开 ChatGPT。
- 要中文界面：`codex-buddy lang zh`（会加一个「ChatGPT 汉化版」图标，原来的 ChatGPT 不动）；换回 `codex-buddy lang en`。
- 用户要不用 CodexBuddy 了：先 `codex-buddy restore`，把列出的事告诉用户，同意后 `codex-buddy restore --yes`。ChatGPT 要先退出。

## 出问题时

| 看到的 | 怎么办 |
|---|---|
| 结论：先请用户退出 CodexBuddy | 请用户关掉 CodexBuddy 窗口，再运行同一条命令 |
| 结论：还没登录过 | 请用户在 CodexBuddy 里点这家的卡扫码 |
| 结论：没找到 Codex | `codex-buddy install` |
| 结论：连不上网 | 请用户检查网络；CodexBuddy 联网后才能用 |
| ChatGPT 里报 Key 不对（401） | 请用户在 CodexBuddy 里点这家卡号旁的「换」，换一个新 Key |
| ChatGPT 里报余额不足（402） | 请用户在 CodexBuddy 里点卡片右下角「余额 · 去充值」，或 `codex-buddy use zhipu` 换免费的智谱 |
| ChatGPT 里报限速（429） | 过一会儿再试，或换一家 |
| ChatGPT 打不开、不回答 | `codex-buddy fix`，再 `codex-buddy restart`；还不行看 `codex-buddy log` |
