# GitHub 上传指南

## 上传前准备

### 1. 更新 package.json 中的仓库信息

在 `package.json` 中，将以下内容替换为您的实际 GitHub 仓库地址：

```json
"repository": {
  "type": "git",
  "url": "https://github.com/your-username/browser-ocr.git"
},
"bugs": {
  "url": "https://github.com/your-username/browser-ocr/issues"
},
"homepage": "https://github.com/your-username/browser-ocr#readme"
```

### 2. 检查敏感信息

确保代码中没有包含：
- API 密钥
- 密码
- 个人敏感信息
- 硬编码的本地路径

## 上传步骤

### 方法一：使用 Git 命令行

```bash
# 1. 初始化 Git 仓库（如果还没有）
git init

# 2. 添加所有文件
git add .

# 3. 提交更改
git commit -m "Initial commit: Browser OCR application"

# 4. 在 GitHub 上创建新仓库后，添加远程仓库
git remote add origin https://github.com/your-username/browser-ocr.git

# 5. 推送到 GitHub
git branch -M main
git push -u origin main
```

### 方法二：使用 GitHub Desktop

1. 打开 GitHub Desktop
2. 点击 "File" -> "Add Local Repository"
3. 选择项目目录
4. 点击 "Publish repository"
5. 填写仓库名称和描述
6. 点击 "Publish Repository"

### 方法三：使用 GitHub Web 界面

1. 在 GitHub 上创建新仓库
2. 按照页面上的指示上传文件

## 上传后建议

### 1. 添加仓库描述

在 GitHub 仓库设置中添加描述：
```
浏览器端OCR文字识别应用，基于Paddle.js，支持中文、英文、数字识别
```

### 2. 添加 Topics（标签）

建议添加以下标签：
- `ocr`
- `paddlejs`
- `javascript`
- `browser`
- `text-recognition`
- `vite`

### 3. 设置仓库可见性

- **Public**：公开仓库，任何人都可以查看
- **Private**：私有仓库，只有您和协作者可以查看

### 4. 启用 GitHub Pages（可选）

如果需要在线演示：

1. 进入仓库 Settings
2. 找到 Pages 选项
3. 选择 Source 为 `gh-pages` 分支或 `main` 分支的 `/docs` 文件夹
4. 构建项目：`npm run build`
5. 将 `dist/` 目录内容部署到 GitHub Pages

## 注意事项

1. **不要提交 node_modules**：已在 `.gitignore` 中排除
2. **不要提交 dist/**：构建产物应该通过 CI/CD 生成
3. **提交 package-lock.json**：确保依赖版本一致性
4. **添加 LICENSE**：已包含 MIT 许可证
5. **完善 README**：已优化，包含完整的使用说明

## 后续维护

- 定期更新依赖：`npm update`
- 修复安全问题：`npm audit fix`
- 保持 README 更新
- 及时回复 Issues 和 PR

祝您上传顺利！🎉

