// Node.js Module polyfill for browser environment
(function() {
    // 不使用严格模式，以支持 arguments.callee 等
    
    // 创建 Module 构造函数
    if (typeof window !== 'undefined' && typeof window.Module === 'undefined') {
        window.Module = function(id, parent) {
            this.id = id;
            this.exports = {};
            this.parent = parent;
            this.filename = null;
            this.loaded = false;
            this.children = [];
        };
        
        // Module 的静态方法
        window.Module._cache = {};
        window.Module._extensions = {};
        
        // 提供基本的 require 函数
        if (typeof window.require === 'undefined') {
            window.require = function(id) {
                // 简单的 require 实现
                if (window.Module._cache[id]) {
                    return window.Module._cache[id].exports;
                }
                return {};
            };
        }
        
        // 提供 module.exports
        if (typeof window.module === 'undefined') {
            window.module = { exports: {} };
        }
        
        // 提供 exports
        if (typeof window.exports === 'undefined') {
            window.exports = window.module.exports;
        }
    }
    
    // 确保 global 对象存在
    if (typeof global === 'undefined') {
        if (typeof window !== 'undefined') {
            window.global = window;
        } else if (typeof globalThis !== 'undefined') {
            globalThis.global = globalThis;
        }
    }
    
    // 为 arguments 对象添加 callee 支持（非严格模式）
    // 注意：这只是一个基本的 polyfill，实际使用中可能需要更完整的实现
    if (typeof window !== 'undefined') {
        try {
            // 尝试创建一个测试函数来检查是否支持 callee
            var testFunc = function() {
                return arguments.callee;
            };
            testFunc();
        } catch (e) {
            // 如果不支持，提供一个基本的 polyfill
            // 注意：这不能完全解决问题，但可以帮助某些情况
        }
    }
})();

