<div align="center">
  <img src="docs/assets/logo-mark.svg" width="72" height="72" alt="Agent Capsule 图标">
  <h1>Agent Capsule</h1>
  <p>
    <a href="https://www.npmjs.com/package/agent-capsule"><img src="docs/assets/readme/package.svg" alt="agent-capsule 的 npm 包"></a>
    <a href="LICENSE"><img src="docs/assets/readme/license.svg" alt="MIT 许可证"></a>
    <a href="docs/MIGRATION-MATRIX.md"><img src="docs/assets/readme/harnesses.svg" alt="Codex、Claude Code、DSH、Pi 和 Antigravity 的迁移实测"></a>
  </p>
  <p>
    <a href="README.md">English</a> · <a href="https://agent-capsule.ai/">官网</a> · <a href="docs/USAGE.zh-CN.md">用户手册</a> · <a href="docs/README.md">开发文档</a>
  </p>
</div>

**换个 Agent，换台电脑，接着上次的工作。** Agent Capsule 能把对话、工具记录和改到一半的代码一起带走。你也可以跨编程和办公客户端找回过去的讨论，把解决问题的那几轮问答分享给同事。

## 安装

**在聊天里**，选一句发给 Codex、Claude Code、DSH、Pi 或 Antigravity。

**正式版（默认）**

```text
请按 https://github.com/agentcapsule/agent-capsule/blob/dev/INSTALL.md 安装 Agent Capsule 正式版。
```

**预览版** · 提前体验新功能。从 1.4 预览版起，可以在 Windows 上原生迁移会话、汇总办公聊天或批量收集网页聊天。

```text
请按 https://github.com/agentcapsule/agent-capsule/blob/dev/INSTALL.md 安装 Agent Capsule 预览版。
```

按提示授权，Agent 会告诉你哪些客户端已就绪、是否需要新开对话。装好后，可以[换个客户端续聊](#换个客户端续聊)、[汇总聊天记录](#汇总和检索聊天记录)，或[做一次年度回顾](#年度汇总)。

**在终端里**，准备好 Node.js 22.13+ 和 npm。Windows 请按 [PowerShell 步骤](docs/USAGE.zh-CN.md#原生-windows) 使用 `npm.cmd` 和 `cap.cmd`。macOS、Linux 或 WSL 下，保留 `@latest` 安装正式版，换成 `@next` 安装预览版。

```sh
npm install -g agent-capsule@latest
cap setup
cap doctor
```

## 换个客户端续聊

**在聊天里**，对 Codex 说「用 cap 把这段对话转到 DeepSeek Harness（DSH）」，或在新对话里问「用 cap 列出这个项目最近的对话」。

**在终端里**，在项目目录运行第一行，选一条已完成的会话。把第二行的 `1` 换成对应编号，在同一个终端运行并确认交接。

<!-- quickstart:begin -->
```sh
cap sessions
cap move 1 --to dsh
```
<!-- quickstart:end -->

在 DSH 里打开新会话，直接说「给刚才修的 bug 补个回归测试吧」。改过的代码还在原目录。如果显示 `queued`，请打开 DSH 并启用 Capsule 插件，等待会话出现。

Codex、Claude Code、DSH 和 Pi 支持双向迁移。Antigravity 能导出会话，接收时只能挂载项目上下文。迁移不调用模型，续聊由目标客户端计费。[迁移实测](docs/MIGRATION-MATRIX.md)

[只用 Codex 体验样例](docs/USAGE.zh-CN.md#体验样例) · [免账号离线体验](examples/quickstart/README.md) · [观看交接演示](docs/assets/demos/claude-to-codex-cli.mp4)

## 汇总和检索聊天记录

**在聊天里**，按聊天来源选一段发给 Agent。

**只汇总本机**

```text
请用 cap 只汇总这台电脑上的编程和办公聊天。
```

**本机和 SSH 远端**

```text
先用 cap 列出 SSH 主机让我选，再汇总本机和所选主机的聊天。
```

**只收集网页聊天**

```text
请用 cap 带我设置浏览器扩展，只收集 ChatGPT 和 Gemini 网页端的聊天。
```

**本机、SSH 远端和网页一起汇总**

```text
先用 cap 列出 SSH 主机让我选，再汇总本机和所选主机的聊天。
然后带我用浏览器扩展收集 ChatGPT 和 Gemini 的网页聊天。
```

**通过 SSH 汇总时**，cap 会按需在你选的主机上安装或更新 Capsule，收集远端编程客户端的会话。[跨设备检索](docs/USAGE.zh-CN.md#跨设备检索)

**收集网页聊天时**，按引导在 Chrome、Chromium、Edge 或 Brave 中加载扩展，登录所选网站。扩展会逐个打开侧栏里的会话。如果聊天记录多，首次收集可能需要较长时间。保持收集窗口打开，直到显示结果。[网页收集步骤](docs/USAGE.zh-CN.md#导入网页聊天)

汇总后，直接追问「上个月有哪些问题还没解决？帮我找到当时的对话。」

**在终端里**，在任意目录运行以下两行，把「缓存」换成你聊过的关键词。

```sh
cap recall --local
cap history "缓存"
```

运行 `cap recall` 可以选择 SSH 主机和网站。桌面端汇总结果里的网页收集链接在 5 分钟内有效。Mac 用户也可以运行 `cap recall --safari`，用 Safari 免扩展收集。[更多检索示例](docs/USAGE.zh-CN.md#日常汇总与回查)

## 还能做什么

- **[换台电脑继续工作](docs/USAGE.zh-CN.md#跨设备交接)**。把会话和项目文件打包成 `.capsule`，在另一台电脑上恢复到新目录。
- **[分享解决方案](docs/USAGE.zh-CN.md#分享解决方案)**。只选有用的几轮问答，去掉项目文件。

**隐私提醒**　本机历史和导出的 `.hcapsule` 都未加密。只加载可信文件，分享前检查聊天内容里有没有私人信息。

### 年度汇总

[Capsule Recap](https://github.com/agentcapsule/recap) 技能可以把一年的聊天做成年度胶囊，里面有一封写给你的长信和一张可以分享的海报。新开一个对话，把下面这句话发给 Agent。

```text
请从 GitHub 仓库 agentcapsule/recap 安装 capsule-recap 技能，带我生成 2026 年度胶囊。
```

也可以直接问 Agent，这一年你有哪些变化。

> 请使用 cap 尽可能回顾这一年来你所认识的我。有哪些事让我改变了想法？你是从哪几次对话里发现的？

## 项目资料

[构建与测试](docs/README.md#build-from-source) · [会话格式](docs/session-formats/README.md)

独立社区项目，与各客户端厂商无隶属关系。[MIT 许可证](LICENSE) · [评测数据许可证](benchmark/context-bench/LICENSE) · [来源声明](benchmark/NOTICE.md)

<p align="center">
  用微信扫码加入 Agent Capsule 用户交流群。<br>
  <img src="docs/assets/readme/wechat-group.png" width="240" alt="Agent Capsule 微信交流群二维码">
</p>
