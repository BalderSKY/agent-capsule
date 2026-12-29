<div align="center">
  <img src="docs/assets/logo-mark.svg" width="72" height="72" alt="Agent Capsule logo">
  <h1>Agent Capsule</h1>
  <p>
    <a href="https://www.npmjs.com/package/agent-capsule"><img src="docs/assets/readme/package.svg" alt="agent-capsule on npm"></a>
    <a href="LICENSE"><img src="docs/assets/readme/license.svg" alt="MIT license"></a>
    <a href="docs/MIGRATION-MATRIX.md"><img src="docs/assets/readme/harnesses.svg" alt="Tested transfers for Codex, Claude Code, DSH, Pi and Antigravity"></a>
  </p>
  <p>
    <a href="README.zh-CN.md">简体中文</a> · <a href="https://agent-capsule.ai/en/">Website</a> · <a href="docs/USAGE.md">User guide</a> · <a href="docs/README.md">Dev docs</a>
  </p>
</div>

**Switch agents or computers without starting over.** Take your conversation, tool results and unfinished work with you. Search chats across coding and office apps to find a decision or share the exchange that fixed a bug.

## Install

**In chat** · Send one of these prompts to Codex, Claude Code, DSH, Pi or Antigravity.

**Stable (default)**

```text
Install the stable release of Agent Capsule using https://github.com/agentcapsule/agent-capsule/blob/dev/INSTALL.md
```

**Preview** · Try new features early. Native Windows transfers, office app history and bulk web collection are available from 1.4, including preview builds.

```text
Install the preview release of Agent Capsule using https://github.com/agentcapsule/agent-capsule/blob/dev/INSTALL.md
```

Approve access when prompted. Your agent will tell you which clients are ready and whether to start a new chat. From there, [continue in another client](#continue-in-another-client), [collect and search chats](#collect-and-search-chats) or [review your year](#your-year-in-review).

**In a terminal** · Use Node.js 22.13+ and npm. On Windows, follow the [PowerShell steps for `npm.cmd` and `cap.cmd`](docs/USAGE.md#native-windows). On macOS, Linux or WSL, use `@latest` for stable or replace it with `@next` for the preview.

```sh
npm install -g agent-capsule@latest
cap setup
cap doctor
```

## Continue in another client

**In chat** · In Codex, ask “Use cap to move this conversation to DeepSeek Harness (DSH),” or in a new chat ask “Use cap to list recent chats in this project.”

**In a terminal** · In your project, run the first line. Replace `1` with a completed session’s number, then run the second line in the same terminal.

<!-- quickstart:begin -->
```sh
cap sessions
cap move 1 --to dsh
```
<!-- quickstart:end -->

Open the new chat in DSH and ask “Can you add a test for the bug we just fixed?” Your edits stay in place. If you see `queued`, open DSH with the Capsule plugin enabled.

Codex, Claude Code, DSH and Pi support two-way transfers. Antigravity can export sessions and accept project context only. Transfers make no model calls. Normal rates apply when you resume. [Tested routes](docs/MIGRATION-MATRIX.md)

[Try a sample with just Codex](docs/USAGE.md#try-a-sample) · [Offline walkthrough without an account](examples/quickstart/README.md) · [Watch a handoff](docs/assets/demos/claude-to-codex-cli.mp4)

## Collect and search chats

**In chat** · Pick the prompt that matches where your chats are.

**This computer only**

```text
Use cap to collect chats only from coding and office apps on this computer.
```

**This computer and SSH hosts**

```text
Use cap to list my SSH hosts, then collect chats from this computer and the hosts I choose.
```

**Web chats only**

```text
Use cap to help me set up the browser extension and collect only my ChatGPT and Gemini web chats.
```

**This computer, SSH hosts and web chats**

```text
Use cap to list my SSH hosts, then collect chats from this computer and the hosts I choose.
Next, help me collect my ChatGPT and Gemini chats with the browser extension.
```

**Over SSH**, Capsule collects chats from coding clients on the hosts you select. It installs or updates itself there as needed. [Search across computers](docs/USAGE.md#search-across-computers)

**For web chats**, follow the prompts to load the extension in Chrome, Chromium, Edge or Brave and sign in to the sites you chose. The extension opens each chat in the sidebar, so the first run can take a while if you have a long history. Keep the collection window open until you see the results. [Web collection guide](docs/USAGE.md#import-web-chats)

Once your chats are ready, try asking “What questions did we leave open last month? Show me the conversations where they came up.”

**In a terminal** · Run these from any folder. Replace “cache” with a word from a past chat.

```sh
cap recall --local
cap history "cache"
```

Run `cap recall` to choose SSH hosts and websites. On a desktop, the web collection link in the results is valid for five minutes. On a Mac, run `cap recall --safari` to use Safari without an extension. [More search examples](docs/USAGE.md#find-past-chats)

## More ways to use Capsule

- **[Change computers](docs/USAGE.md#change-computers).** Pack a session and project files into a `.capsule` and restore it to a new folder.
- **[Share a solution](docs/USAGE.md#share-a-solution).** Pick a few exchanges and leave out project files.

**Privacy** · Local history and `.hcapsule` exports are unencrypted. Only restore trusted files and review messages for private details before sharing.

### Your year in review

[Capsule Recap](https://github.com/agentcapsule/recap) is a separate skill that turns a year of chats into a personal review, a letter to you and a poster you can share. Send this in a new chat.

```text
Install the capsule-recap skill from agentcapsule/recap on GitHub and guide me through my 2026 review.
```

For a quick reflection, ask your agent directly.

> Use cap to look beyond our most recent chats. What did I change my mind about this year, and which conversations show it?

## Project

[Build and test](docs/README.md#build-from-source) · [Session formats](docs/session-formats/README.md)

Independent community project, unaffiliated with the client vendors. [MIT](LICENSE) · [Benchmark data license](benchmark/context-bench/LICENSE) · [Attribution](benchmark/NOTICE.md)

<p align="center">
  Scan with WeChat to join the Agent Capsule user group.<br>
  <img src="docs/assets/readme/wechat-group.png" width="240" alt="QR code for the Agent Capsule WeChat group">
</p>
