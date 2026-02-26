#!/bin/bash
# 将小红书文案智能体推送到 GitHub

set -e

cd "$(dirname "$0")"

echo "📁 当前目录: $(pwd)"
echo ""

# 1. 初始化 Git 仓库（如果还没有）
if [ ! -d .git ]; then
  echo "1️⃣ 初始化 Git 仓库..."
  git init
else
  echo "1️⃣ Git 仓库已存在，跳过初始化"
fi

# 2. 添加所有文件
echo "2️⃣ 添加文件到暂存区..."
git add .

# 3. 提交
echo "3️⃣ 提交到本地仓库..."
git commit -m "首次提交，上传海澜之家小红书文案智能体页面" || echo "（可能没有新变更需要提交）"

# 4. 添加远程仓库
echo "4️⃣ 添加远程仓库..."
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/hongdouzi6-sketch/品牌在小红书渠道的电商文案智能体.git"

# 5. 推送到 main 分支
echo "5️⃣ 推送到 GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "✅ 推送完成！"
echo "🔗 仓库地址: https://github.com/hongdouzi6-sketch/品牌在小红书渠道的电商文案智能体"
