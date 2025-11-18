# GitHub 上传步骤

## ✅ 已完成

- [x] Git 仓库已初始化
- [x] 所有文件已添加到暂存区
- [x] 已创建初始提交
- [x] 分支已重命名为 `main`

## 📋 接下来需要您手动完成

### 步骤 1: 在 GitHub 上创建新仓库

1. 登录 GitHub (https://github.com)
2. 点击右上角的 **+** 号，选择 **New repository**
3. 填写仓库信息：
   - **Repository name**: `browser-ocr` (或您喜欢的名称)
   - **Description**: `浏览器端OCR文字识别应用，基于Paddle.js`
   - **Visibility**: 选择 Public 或 Private
   - ⚠️ **不要**勾选 "Initialize this repository with a README"（因为我们已经有了）
4. 点击 **Create repository**

### 步骤 2: 更新 package.json（重要！）

在推送之前，请先修改 `package.json` 中的仓库地址：

将 `your-username` 替换为您的 GitHub 用户名：

```json
"repository": {
  "type": "git",
  "url": "git+https://github.com/YOUR_USERNAME/browser-ocr.git"
},
"bugs": {
  "url": "https://github.com/YOUR_USERNAME/browser-ocr/issues"
},
"homepage": "https://github.com/YOUR_USERNAME/browser-ocr#readme"
```

然后重新提交：

```bash
git add package.json
git commit -m "Update repository URLs in package.json"
```

### 步骤 3: 添加远程仓库并推送

在项目目录下执行以下命令（将 `YOUR_USERNAME` 替换为您的 GitHub 用户名）：

```bash
# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/browser-ocr.git

# 推送到 GitHub
git push -u origin main
```

### 步骤 4: 验证

推送成功后，访问您的 GitHub 仓库页面，应该能看到所有文件。

## 🔐 如果遇到认证问题

如果推送时要求输入用户名和密码：

### 方法 1: 使用 Personal Access Token (推荐)

1. 在 GitHub 上生成 Personal Access Token:
   - Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Generate new token (classic)
   - 勾选 `repo` 权限
   - 复制生成的 token

2. 推送时，密码处输入 token（不是您的 GitHub 密码）

### 方法 2: 使用 SSH

```bash
# 添加 SSH 远程仓库
git remote set-url origin git@github.com:YOUR_USERNAME/browser-ocr.git

# 推送
git push -u origin main
```

## 📝 推送后建议

1. **添加仓库描述和 Topics**
   - 在仓库页面点击 ⚙️ Settings
   - 添加描述和标签（topics）

2. **添加 README 徽章**（可选）
   - 如果使用 GitHub Actions，会自动显示构建状态

3. **启用 GitHub Pages**（可选）
   - Settings → Pages
   - 选择 Source 为 `main` 分支的 `/docs` 文件夹
   - 或使用 GitHub Actions 自动部署

## 🎉 完成！

上传成功后，您的项目就可以在 GitHub 上访问了！

