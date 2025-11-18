// Vite插件：禁用某些模块的严格模式
export default function noStrictPlugin() {
  return {
    name: 'no-strict',
    transform(code, id) {
      // 只处理 @paddlejs-models/ocr 相关的文件
      if (id.includes('@paddlejs-models/ocr') || id.includes('paddlejs')) {
        // 移除 'use strict' 指令
        code = code.replace(/'use strict';?/g, '');
        code = code.replace(/"use strict";?/g, '');
        return {
          code,
          map: null
        };
      }
      return null;
    }
  };
}

