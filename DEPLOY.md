# 部署指南

## 一、推送到 GitHub

在终端执行（需已配置 GitHub 认证）：

```bash
cd /Users/hongdou/Documents/xiaohongshu-copy-agent
git add .
git commit -m "添加 Vercel 部署配置"
git push origin main
```

## 二、Vercel 部署

### 1. 连接 GitHub

1. 打开 https://vercel.com 并登录（可用 GitHub 账号）
2. 点击 **Add New** → **Project**
3. 选择 **Import Git Repository**，找到 `hongdouzi6-sketch/xiaohongshu-copy-agent`
4. 点击 **Import**

### 2. 配置环境变量

在 Vercel 项目设置页中：

1. 进入 **Settings** → **Environment Variables**
2. 添加变量：
   - **Name**: `ZHIPU_API_KEY`
   - **Value**: 你的智谱 AI API Key
   - **Environment**: Production / Preview / Development 全选

### 3. 部署

点击 **Deploy**，等待构建完成。

### 4. 访问

部署成功后，Vercel 会提供访问地址，例如：

```
https://xiaohongshu-copy-agent-xxx.vercel.app
```

---

## 三、本地验证

```bash
npm run build
npm run preview
```

构建完成后访问 http://localhost:4173 预览生产版本（需本地同时运行 `npm run dev:server` 或部署后使用线上 API）。
