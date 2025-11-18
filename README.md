# 🔍 浏览器OCR文字识别应用

基于 Paddle.js 的浏览器端OCR文字识别工具，支持在浏览器中直接识别图片中的文字，无需后端服务。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-5.4+-646CFF.svg)](https://vitejs.dev/)

## 功能特点

- ✅ **浏览器端运行** - 完全在浏览器中运行，无需服务器
- ✅ **支持多语言** - 识别中文、英文、数字
- ✅ **实时识别** - 快速识别图片中的文字
- ✅ **可视化显示** - 自动标注识别到的文本区域
- ✅ **结果导出** - 一键复制识别结果
- ✅ **现代化UI** - 美观易用的用户界面

## 快速开始

### 方式一：直接使用（CDN方式，推荐）

1. **启动开发服务器**

```bash
npm install
npm run dev
```

或者使用其他静态文件服务器：

```bash
# 使用 Python
python -m http.server 8872

# 使用 Node.js http-server
npx http-server . -p 8872
```

2. **访问应用**

打开浏览器访问：http://localhost:8872

> 注意：首次使用会从CDN加载OCR模型，需要网络连接。

### 方式二：使用npm包（推荐用于生产环境）

1. **安装依赖**

```bash
npm install
```

2. **使用Vite启动**

```bash
npm run dev:vite
```

3. **构建生产版本**

```bash
npm run build
```

这种方式会将OCR模块打包到项目中，不依赖CDN。

## 使用方法

1. **上传图片**：点击上传区域或拖拽图片文件
2. **等待模型加载**：首次使用需要加载OCR模型（约几秒钟）
3. **开始识别**：点击"开始识别"按钮
4. **查看结果**：识别结果会显示在右侧面板
5. **复制文本**：点击"复制文本"按钮复制识别结果

## 技术栈

- **Paddle.js** - 百度PaddlePaddle的JavaScript版本
- **@paddlejs-models/ocr** - OCR模型包
- **原生JavaScript** - 无需框架，轻量高效
- **HTML5 Canvas** - 图片显示和标注

## 支持的图片格式

- JPEG (.jpg, .jpeg)
- PNG (.png)
- 其他浏览器支持的图片格式

## 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari
- 其他支持 ES6 模块的现代浏览器

## 注意事项

1. **首次加载**：首次使用时需要下载OCR模型文件，可能需要一些时间
2. **网络要求**：需要从CDN加载模型文件，确保网络连接正常
3. **图片大小**：建议使用清晰度较高的图片以获得更好的识别效果
4. **隐私保护**：所有处理都在本地浏览器完成，图片不会上传到服务器

## 项目结构

```
ocr/
├── index.html              # 主页面
├── main-npm.js             # OCR逻辑（npm包版本）
├── main.js                 # OCR逻辑（CDN版本）
├── style.css               # 样式文件
├── polyfills.js            # Node.js polyfills
├── vite-plugin-no-strict.js # Vite插件（处理严格模式）
├── vite.config.js          # Vite配置文件
├── package.json            # 项目配置
├── package-lock.json       # 依赖锁定文件
├── README.md               # 说明文档
├── LOCAL_DEPLOYMENT.md     # 本地部署说明
├── LICENSE                 # MIT许可证
└── .gitignore             # Git忽略文件
```

## 开发说明

### 使用npm包方式（推荐，当前实现）

当前实现使用本地npm包，所有依赖都在 `node_modules` 中，支持完全本地化运行。

```bash
npm install
npm run dev:vite
```

### 使用CDN方式（备选）

如果需要使用CDN方式，可以修改 `index.html` 中的脚本引用：

```html
<!-- 改为使用 main.js（CDN版本） -->
<script type="module" src="main.js"></script>
```

## 贡献

欢迎提交 Issue 和 Pull Request！详情请查看 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

本项目采用 [MIT License](LICENSE) 许可证。

## 参考链接

- [Paddle.js GitHub](https://github.com/PaddlePaddle/Paddle.js)
- [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)
- [在线体验](https://paddlejs.baidu.com/ocr)

