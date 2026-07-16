# PodEcho

[English](#english) · [中文](#中文)

<a id="english"></a>

An AI podcast memory tool that helps listeners retain what they hear and turn it into reusable knowledge.

🥈 Build with TRAE @Singapore - 2nd place, Top 2%, independently built and shipped in one day.

- [Live Demo](https://pod-echo.vercel.app/)

> The repository is ready for a Vercel demo: podcast data and transcripts ship as static assets, while AI reflection runs through server-side Vercel Functions.

![PodEcho landing page](./docs/images/landing.png)

## The Problem

People spend hours listening to thoughtful podcasts, but most insights disappear soon after the episode ends.
Bookmarks and summaries help with recall, but they rarely turn passive listening into active understanding.
PodEcho focuses on the learning loop after listening: mark the moment, reflect with AI, and turn scattered thoughts into a reusable learning report.

## Content sources and usage

The current demo library contains a small set of podcast episodes initially discovered through BestBlogs.dev and RSS. PodEcho preserves links to the original publishers wherever available; episode content and related rights remain with their respective creators.

Transcripts and excerpts in this repository are included to demonstrate the learning workflow, not to republish or replace the original episodes. Before a public production release, full transcripts should be replaced with short excerpts unless redistribution permission has been confirmed. Future ingestion is intended for user-provided or authorized audio/RSS sources, with transcription handled through Whisper or a comparable speech-to-text service.

## How It Works

### 1. Find a high-signal episode

![PodEcho podcast memory library](./docs/images/podcast-library.png)

### 2. Select a passage and think with AI

![PodEcho Deep Dive reflection](./docs/images/deep-dive.png)

### 3. Turn reflection into a reusable learning report

<p align="center">
  <img src="./docs/images/learning-report.png" width="520" alt="PodEcho learning report summary" />
</p>

## Product Decisions

- **Curated depth over catalog breadth.** The demo uses a small, reviewed podcast set with full transcripts so the complete learning loop remains reliable without depending on a crawler.
- **Reflection over one-click summarization.** AI starts from a passage the listener chose, preserving user intent and turning passive consumption into an active conversation.
- **A deployable portfolio boundary.** Podcast data ships as static assets, while DeepSeek calls run through Vercel Functions so the public demo stays simple without exposing the API key.

## Current Demo Scope

The repository includes a small curated podcast dataset with local transcripts so the core interaction can be tested without needing a crawler.
The main flow is:

1. Browse curated podcast episodes.
2. Open an episode and read its transcript.
3. Highlight text and ask AI to extract or discuss the idea.
4. Save notes and export an HTML/PDF learning report.

## Run Locally

Prerequisites:

- Node.js 18+
- A DeepSeek API key for AI reflection features

Install and build the app:

```bash
npm install
npm run build
```

The curated dataset and transcript files are committed as static assets. Run `npm run data:export` after changing the local source dataset.

Set up the backend:

```bash
cd backend
npm install
cp .env.example .env
```

Then edit `backend/.env`:

```bash
PORT=3000
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

Start the app:

```bash
npm run start
```

Open:

```bash
http://localhost:3000
```

Health check:

```bash
curl http://localhost:3000/api/health
```

## Deployment Notes

Connect the GitHub repository to Vercel and add this environment variable for Production and Preview:

```bash
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

Vercel will run `npm run build`, publish `dist`, and deploy the handlers under `api/ai` as Functions. See [DEPLOY.md](./DEPLOY.md) for the deployment and verification checklist.

---

<a id="中文"></a>

## 中文

PodEcho 是一款 AI 播客记忆工具，帮助听众记住所听内容，并将其转化为可复用的知识。

🥈 Build with TRAE @Singapore 亚军，前 2%；独立开发，并在一天内完成上线。

- [在线演示](https://pod-echo.vercel.app/)

> 本仓库已可直接部署为 Vercel 演示：播客数据和逐字稿以静态资源形式提供，AI 反思功能则通过服务端 Vercel Functions 运行。

![PodEcho 首页](./docs/images/landing.png)

## 问题

人们花数小时收听有深度的播客，但节目结束后，大多数洞见很快就会消失。
书签和摘要有助于回忆，却很少能将被动收听转化为主动理解。
PodEcho 聚焦于收听后的学习闭环：标记关键时刻、借助 AI 反思，并将零散想法整理成可复用的学习报告。

## 内容来源与使用说明

当前演示内容库包含少量播客节目，这些节目最初通过 BestBlogs.dev 和 RSS 发现。只要原始发布链接可用，PodEcho 都会予以保留；节目内容及相关权利仍归各自创作者所有。

本仓库中的逐字稿和摘录仅用于演示学习流程，无意重新发布或替代原始节目。在公开的正式版本发布前，除非已确认获得再分发许可，否则完整逐字稿应替换为短篇摘录。未来计划接入由用户提供或已获授权的音频/RSS 来源，并通过 Whisper 或类似的语音转文字服务完成转录。

## 工作方式

### 1. 找到一集高信息密度的节目

![PodEcho 播客记忆库](./docs/images/podcast-library.png)

### 2. 选择一段内容，与 AI 一起思考

![PodEcho 深度反思](./docs/images/deep-dive.png)

### 3. 将反思转化为可复用的学习报告

<p align="center">
  <img src="./docs/images/learning-report.png" width="520" alt="PodEcho 学习报告摘要" />
</p>

## 产品决策

- **精选深度优先于内容广度。** 演示版采用规模较小、经过审核且带有完整逐字稿的播客集合，让完整学习闭环无需依赖爬虫也能稳定运行。
- **反思优先于一键摘要。** AI 从听众主动选择的段落出发，保留用户意图，将被动消费转化为主动对话。
- **可部署的作品集边界。** 播客数据以静态资源形式提供，DeepSeek 调用通过 Vercel Functions 运行，让公开演示保持简单，同时避免暴露 API 密钥。

## 当前演示范围

仓库包含一组精选的播客数据及本地逐字稿，无需爬虫即可测试核心交互。
主要流程如下：

1. 浏览精选播客节目。
2. 打开节目并阅读逐字稿。
3. 高亮文本，请 AI 提取或讨论其中的观点。
4. 保存笔记，并导出 HTML/PDF 学习报告。

## 本地运行

前置要求：

- Node.js 18+
- 用于 AI 反思功能的 DeepSeek API 密钥

安装并构建应用：

```bash
npm install
npm run build
```

精选数据集和逐字稿文件已作为静态资源提交。修改本地源数据集后，请运行 `npm run data:export`。

配置后端：

```bash
cd backend
npm install
cp .env.example .env
```

然后编辑 `backend/.env`：

```bash
PORT=3000
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

启动应用：

```bash
npm run start
```

打开：

```bash
http://localhost:3000
```

健康检查：

```bash
curl http://localhost:3000/api/health
```

## 部署说明

将 GitHub 仓库连接至 Vercel，并为 Production 和 Preview 环境添加以下环境变量：

```bash
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

Vercel 将运行 `npm run build`、发布 `dist`，并将 `api/ai` 下的处理程序部署为 Functions。部署和验证清单请参阅 [DEPLOY.md](./DEPLOY.md)。
