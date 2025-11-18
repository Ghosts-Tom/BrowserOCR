#!/bin/bash

echo "========================================"
echo "GitHub 上传脚本"
echo "========================================"
echo ""

read -p "请输入您的 GitHub 用户名: " GITHUB_USERNAME
read -p "请输入仓库名称 (直接回车使用 browser-ocr): " REPO_NAME

if [ -z "$REPO_NAME" ]; then
    REPO_NAME="browser-ocr"
fi

echo ""
echo "正在更新 package.json..."
sed -i.bak "s/your-username/$GITHUB_USERNAME/g" package.json
sed -i.bak "s/browser-ocr/$REPO_NAME/g" package.json
rm -f package.json.bak

echo ""
echo "正在提交 package.json 的更改..."
git add package.json
git commit -m "Update repository URLs in package.json" > /dev/null 2>&1

echo ""
echo "正在添加远程仓库..."
git remote remove origin > /dev/null 2>&1
git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo ""
echo "========================================"
echo "准备就绪！"
echo "========================================"
echo ""
echo "接下来请："
echo "1. 在 GitHub 上创建新仓库: https://github.com/new"
echo "   仓库名称: $REPO_NAME"
echo "   不要勾选 'Initialize this repository with a README'"
echo ""
read -p "2. 创建完成后，按回车键继续推送..."

echo ""
echo "正在推送到 GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "✅ 上传成功！"
    echo "========================================"
    echo ""
    echo "您的项目地址: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
else
    echo ""
    echo "========================================"
    echo "❌ 推送失败"
    echo "========================================"
    echo ""
    echo "可能的原因："
    echo "1. 仓库还未创建，请先在 GitHub 上创建仓库"
    echo "2. 认证失败，请使用 Personal Access Token"
    echo "3. 网络问题"
    echo ""
    echo "请查看 UPLOAD_STEPS.md 获取详细帮助"
fi

