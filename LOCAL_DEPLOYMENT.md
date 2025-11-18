# 本地化部署说明

## 当前状态

✅ **已满足本地化运行要求**：
- 使用 npm 包 `@paddlejs-models/ocr`，所有依赖都在本地 `node_modules`
- 不依赖外部 CDN
- 使用 Vite 进行本地构建和打包

## 部署步骤

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式运行

```bash
npm run dev:vite
```

### 3. 构建生产版本

```bash
npm run build
```

构建后的文件在 `dist/` 目录，可以部署到任何静态文件服务器。

### 4. 本地部署

构建完成后，可以使用以下方式部署：

#### 方式一：使用静态文件服务器

```bash
# 进入构建目录
cd dist

# 使用 Python
python -m http.server 8872

# 或使用 Node.js http-server
npx http-server . -p 8872
```

#### 方式二：使用 Nginx

将 `dist/` 目录的内容复制到 Nginx 的网站根目录。

#### 方式三：使用其他 Web 服务器

将 `dist/` 目录的内容部署到任何支持静态文件的 Web 服务器。

## 注意事项

1. **模型文件**：OCR 模型文件会在首次使用时从 Paddle.js 的 CDN 下载（约几MB），之后会缓存在浏览器中
2. **浏览器兼容性**：需要支持 WebGL 的现代浏览器（Chrome、Firefox、Edge 等）
3. **网络要求**：首次使用需要网络连接以下载模型文件，之后可以离线使用

## 完全离线部署（可选）

如果需要完全离线运行，需要：
1. 下载 OCR 模型文件到本地
2. 修改代码中的模型路径指向本地文件
3. 确保所有资源都在本地

## 文件结构

```
ocr/
├── dist/              # 构建后的文件（部署时使用）
├── node_modules/      # 依赖包（本地）
├── index.html         # 主页面
├── main-npm.js        # 主逻辑（使用本地npm包）
├── style.css          # 样式文件
├── polyfills.js       # Node.js polyfills
├── vite.config.js     # Vite 配置
└── package.json       # 项目配置
```

