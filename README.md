# 海澜之家家居 · 小红书文案智能体

基于海澜之家家居品牌调性与三大运营账号规范，一键生成符合小红书平台算法的高转化种草文案。

## 功能特性

- **三大账号适配**：睡眠官、租房版、推荐官，各账号风格与关键词精准区分
- **六大品类支持**：被芯、枕芯、床品套件、床褥、毛毯、浴巾
- **合规保障**：内置广告法禁用词、家纺专属合规规则
- **输出格式**：标题（18-24字）+ 正文（300-500字）+ 8-12 个标签

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

复制 `.env.example` 为 `.env`，填入你的智谱 AI API Key：

```bash
cp .env.example .env
# 编辑 .env，设置 ZHIPU_API_KEY=你的密钥
# 获取地址：https://bigmodel.cn/usercenter/proj-mgmt/apikeys
```

### 3. 启动开发服务

```bash
npm run dev
```

- 前端：http://localhost:5173
- 后端 API：http://localhost:3001

### 4. 生产部署

```bash
npm run build
npm run start
```

生产环境需将前端构建产物（`dist/`）部署到静态服务器，并确保 API 服务可访问。

## 项目结构

```
├── src/           # React 前端
├── server/        # Express 后端 + 文案生成逻辑
├── .cursor/skills/ecommerce-copy-master/  # 原始 SKILL 规则
└── package.json
```

## 技术栈

- 前端：React + Vite + Tailwind CSS
- 后端：Node.js + Express
- AI：智谱 AI API（默认 glm-4-flash，可通过 `ZHIPU_MODEL` 切换）
