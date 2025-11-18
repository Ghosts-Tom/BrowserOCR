// 使用npm包的版本 - 需要配合Vite等打包工具使用
// 在index.html中将 main.js 改为 main-npm.js，并使用 npm run dev:vite 启动
// 注意：不使用严格模式以兼容某些依赖

// 动态导入OCR模块
let ocr;

// DOM元素
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const previewCanvas = document.getElementById('previewCanvas');
const imageName = document.getElementById('imageName');
const removeImageBtn = document.getElementById('removeImage');
const recognizeBtn = document.getElementById('recognizeBtn');
const clearBtn = document.getElementById('clearBtn');
const statusMessage = document.getElementById('statusMessage');
const loadingIndicator = document.getElementById('loadingIndicator');
const resultsContent = document.getElementById('resultsContent');
const textOutput = document.getElementById('textOutput');
const copyBtn = document.getElementById('copyBtn');

// 全局变量
let currentImage = null;
let ocrInitialized = false;
let recognitionResults = null;

// 动态加载OCR模块
async function loadOCRModule() {
    if (ocr) {
        return ocr;
    }
    
    try {
        // 这个包是 UMD 格式，在浏览器中会挂载到 window.paddlejs.ocr
        // 方式1: 尝试 ES 模块导入
        let ocrModule = await import('@paddlejs-models/ocr');
        console.log('方式1 - OCR模块加载成功');
        console.log('模块导出键:', Object.keys(ocrModule));
        
        // 方式2: 检查 window.paddlejs.ocr（UMD 格式的全局变量）
        if (Object.keys(ocrModule).length === 0 || !ocrModule.init) {
            console.log('方式1失败，尝试方式2: 检查 window.paddlejs.ocr');
            // 等待一下让 UMD 模块执行
            await new Promise(resolve => setTimeout(resolve, 100));
            
            if (window.paddlejs && window.paddlejs.ocr) {
                console.log('找到 window.paddlejs.ocr');
                ocr = window.paddlejs.ocr;
                console.log('使用全局变量 window.paddlejs.ocr');
            }
        }
        
        // 方式3: 尝试从导入的模块中获取
        if (!ocr) {
            if (ocrModule.default && typeof ocrModule.default.init === 'function') {
                ocr = ocrModule.default;
                console.log('使用 default 导出');
            } else if (typeof ocrModule.init === 'function') {
                ocr = ocrModule;
                console.log('使用命名空间导出');
            } else if (ocrModule.ocr && typeof ocrModule.ocr.init === 'function') {
                ocr = ocrModule.ocr;
                console.log('使用 ocr 属性');
            }
        }
        
        // 方式4: 如果还是没有，尝试直接导入 lib/index.js 并等待全局变量
        if (!ocr || typeof ocr.init !== 'function') {
            console.log('尝试方式4: 直接导入 lib/index.js');
            try {
                await import('@paddlejs-models/ocr/lib/index.js');
                // 等待 UMD 模块执行
                await new Promise(resolve => setTimeout(resolve, 200));
                
                if (window.paddlejs && window.paddlejs.ocr) {
                    ocr = window.paddlejs.ocr;
                    console.log('从全局变量获取成功');
                }
            } catch (e) {
                console.warn('方式4失败:', e.message);
            }
        }
        
        // 验证方法是否存在
        console.log('最终 ocr 对象:', ocr);
        console.log('检查 ocr.init:', typeof ocr.init);
        console.log('检查 ocr.recognize:', typeof ocr.recognize);
        
        if (typeof ocr.init !== 'function') {
            throw new Error('无法找到 ocr.init 方法。模块导出键: ' + JSON.stringify(Object.keys(ocrModule)) + '。请检查包的文档或使用其他OCR库。');
        }
        
        console.log('OCR对象已设置，init方法可用');
        return ocr;
    } catch (error) {
        console.error('加载OCR模块失败:', error);
        throw error;
    }
}

// 初始化OCR模型
async function initOCR() {
    try {
        showStatus('正在加载OCR模块...', 'info');
        showLoading(true);
        
        // 先加载模块
        await loadOCRModule();
        
        showStatus('正在初始化OCR模型，请稍候...', 'info');
        await ocr.init();
        ocrInitialized = true;
        
        showStatus('OCR模型加载成功！可以开始识别了', 'success');
        showLoading(false);
        
        if (currentImage) {
            recognizeBtn.disabled = false;
        }
    } catch (error) {
        console.error('OCR初始化失败:', error);
        showStatus('OCR模型加载失败: ' + error.message + '。请检查控制台获取详细信息。', 'error');
        showLoading(false);
    }
}

// 显示状态消息
function showStatus(message, type = 'info') {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';
    
    // 3秒后自动隐藏成功消息
    if (type === 'success') {
        setTimeout(() => {
            statusMessage.style.display = 'none';
        }, 3000);
    }
}

// 显示/隐藏加载指示器
function showLoading(show) {
    loadingIndicator.style.display = show ? 'flex' : 'none';
}

// 上传区域点击事件
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// 文件选择事件
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleImageFile(file);
    }
});

// 拖拽事件
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleImageFile(file);
    } else {
        showStatus('请上传图片文件', 'error');
    }
});

// 处理图片文件
function handleImageFile(file) {
    const reader = new FileReader();
    
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            currentImage = img;
            displayImage(img, file.name);
            recognizeBtn.disabled = !ocrInitialized;
            clearBtn.disabled = false;
            
            // 如果OCR已初始化，自动开始识别
            if (ocrInitialized) {
                showStatus('图片加载成功，可以开始识别', 'success');
            }
        };
        img.src = e.target.result;
    };
    
    reader.readAsDataURL(file);
}

// 显示图片
function displayImage(img, fileName) {
    const ctx = previewCanvas.getContext('2d');
    const maxWidth = 800;
    const maxHeight = 600;
    
    let width = img.width;
    let height = img.height;
    
    // 按比例缩放
    if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = width * ratio;
        height = height * ratio;
    }
    
    previewCanvas.width = width;
    previewCanvas.height = height;
    ctx.drawImage(img, 0, 0, width, height);
    
    imageName.textContent = fileName;
    uploadArea.style.display = 'none';
    imagePreview.style.display = 'block';
}

// 移除图片
removeImageBtn.addEventListener('click', () => {
    currentImage = null;
    fileInput.value = '';
    uploadArea.style.display = 'block';
    imagePreview.style.display = 'none';
    recognizeBtn.disabled = true;
    clearResults();
});

// 开始识别
recognizeBtn.addEventListener('click', async () => {
    if (!currentImage || !ocrInitialized) {
        showStatus('请先上传图片并等待模型加载完成', 'error');
        return;
    }
    
    try {
        showLoading(true);
        showStatus('正在识别图片中的文字...', 'info');
        recognizeBtn.disabled = true;
        
        // 确保OCR模块已加载
        if (!ocr) {
            await loadOCRModule();
        }
        
        // 创建原始图片的副本用于识别
        const img = new Image();
        img.src = currentImage.src;
        
        await new Promise((resolve) => {
            img.onload = resolve;
        });
        
        // 配置选项：在canvas上绘制检测框
        const option = {
            canvas: previewCanvas,
            style: {
                strokeStyle: '#667eea',
                lineWidth: 2,
                fillStyle: 'rgba(102, 126, 234, 0.1)'
            }
        };
        
        // 执行OCR识别
        const result = await ocr.recognize(img, option);
        recognitionResults = result;
        
        // 显示结果
        displayResults(result);
        showStatus('识别完成！', 'success');
        
    } catch (error) {
        console.error('识别失败:', error);
        showStatus('识别失败: ' + error.message, 'error');
    } finally {
        showLoading(false);
        recognizeBtn.disabled = false;
    }
});

// 显示识别结果
function displayResults(result) {
    // 清空之前的结果
    resultsContent.innerHTML = '';
    textOutput.innerHTML = '';
    
    if (!result || !result.text || result.text.length === 0) {
        resultsContent.innerHTML = '<div class="empty-state">未识别到文字</div>';
        textOutput.innerHTML = '<p class="empty-text">未识别到文字</p>';
        copyBtn.style.display = 'none';
        return;
    }
    
    // 显示每个识别结果
    const texts = Array.isArray(result.text) ? result.text : [result.text];
    const points = result.points || [];
    
    let allText = '';
    
    texts.forEach((text, index) => {
        // 创建结果项
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        
        const textDiv = document.createElement('div');
        textDiv.className = 'text';
        textDiv.textContent = text;
        
        const confidenceDiv = document.createElement('div');
        confidenceDiv.className = 'confidence';
        confidenceDiv.textContent = `区域 ${index + 1}`;
        
        resultItem.appendChild(textDiv);
        resultItem.appendChild(confidenceDiv);
        resultsContent.appendChild(resultItem);
        
        allText += text + '\n';
    });
    
    // 显示完整文本
    textOutput.textContent = allText.trim();
    copyBtn.style.display = 'block';
}

// 清空结果
clearBtn.addEventListener('click', () => {
    clearResults();
    showStatus('结果已清空', 'info');
});

function clearResults() {
    resultsContent.innerHTML = '<div class="empty-state">👆 上传图片后点击"开始识别"</div>';
    textOutput.innerHTML = '<p class="empty-text">识别结果将显示在这里...</p>';
    copyBtn.style.display = 'none';
    recognitionResults = null;
    
    // 清除canvas上的绘制
    if (currentImage) {
        const ctx = previewCanvas.getContext('2d');
        ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
        displayImage(currentImage, imageName.textContent);
    }
}

// 复制文本
copyBtn.addEventListener('click', async () => {
    const text = textOutput.textContent;
    if (!text || text.trim() === '') {
        showStatus('没有可复制的文本', 'error');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        showStatus('文本已复制到剪贴板', 'success');
    } catch (error) {
        // 降级方案
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showStatus('文本已复制到剪贴板', 'success');
    }
});

// 页面加载时初始化OCR
window.addEventListener('load', () => {
    initOCR();
});
