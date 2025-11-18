# 自动上传到 GitHub

## 方式一：使用 GitHub CLI（最简单）

### 步骤 1: 登录 GitHub CLI

```bash
gh auth login
```

按照提示操作：
1. 选择 GitHub.com
2. 选择 HTTPS
3. 选择在浏览器中登录（推荐）
4. 完成浏览器认证

### 步骤 2: 自动创建仓库并推送

登录成功后，运行以下命令（将 `YOUR_USERNAME` 替换为您的 GitHub 用户名）：

```bash
# 更新 package.json 中的仓库地址
# Windows PowerShell:
(Get-Content package.json) -replace 'your-username', 'YOUR_USERNAME' -replace 'browser-ocr', 'browser-ocr' | Set-Content package.json

# 提交更改
git add package.json
git commit -m "Update repository URLs"

# 使用 GitHub CLI 创建仓库并推送
gh repo create browser-ocr --public --source=. --remote=origin --push
```

或者使用我创建的脚本：

**Windows:**
```bash
upload-to-github.bat
```

**Linux/Mac:**
```bash
chmod +x upload-to-github.sh
./upload-to-github.sh
```

## 方式二：手动上传（如果不想使用 CLI）

请查看 `UPLOAD_STEPS.md` 获取详细的手动上传步骤。

