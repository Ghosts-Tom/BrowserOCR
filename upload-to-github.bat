@echo off
chcp 65001 >nul
echo ========================================
echo GitHub 上传脚本
echo ========================================
echo.

set /p GITHUB_USERNAME="请输入您的 GitHub 用户名: "
set /p REPO_NAME="请输入仓库名称 (直接回车使用 browser-ocr): "

if "%REPO_NAME%"=="" set REPO_NAME=browser-ocr

echo.
echo 正在更新 package.json...
powershell -Command "(Get-Content package.json) -replace 'your-username', '%GITHUB_USERNAME%' -replace 'browser-ocr', '%REPO_NAME%' | Set-Content package.json"

echo.
echo 正在提交 package.json 的更改...
git add package.json
git commit -m "Update repository URLs in package.json" >nul 2>&1

echo.
echo 正在添加远程仓库...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git

echo.
echo ========================================
echo 准备就绪！
echo ========================================
echo.
echo 接下来请：
echo 1. 在 GitHub 上创建新仓库: https://github.com/new
echo    仓库名称: %REPO_NAME%
echo    不要勾选 "Initialize this repository with a README"
echo.
echo 2. 创建完成后，按任意键继续推送...
pause >nul

echo.
echo 正在推送到 GitHub...
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✅ 上传成功！
    echo ========================================
    echo.
    echo 您的项目地址: https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
) else (
    echo.
    echo ========================================
    echo ❌ 推送失败
    echo ========================================
    echo.
    echo 可能的原因：
    echo 1. 仓库还未创建，请先在 GitHub 上创建仓库
    echo 2. 认证失败，请使用 Personal Access Token
    echo 3. 网络问题
    echo.
    echo 请查看 UPLOAD_STEPS.md 获取详细帮助
)

pause

