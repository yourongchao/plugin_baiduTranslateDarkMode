// ==UserScript==
// @name         百度翻译深色模式切换
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  为百度翻译添加深色模式切换功能
// @author       youyeye
// @match        https://fanyi.baidu.com/*
// @match        https://fanyi.baidu.com/mtpe-individual/transText#/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=baidu.com
// @grant        GM_setValue
// @grant        GM_getValue
// ==/UserScript==

(function() {
    'use strict';

    // 支持设置持久化 ：使用油猴脚本的存储API保存用户的模式偏好，下次访问时自动恢复之前的设置。

    // 创建深色模式样式
    const darkModeCSS = `
        /* 深色模式基础样式 */
        .dark-mode {filter: invert(1) hue-rotate(180deg);}

        /* 优化背景色 */
        .dark-mode body {background-color: #121212 !important;}

        /* 优化文本颜色 */
        .dark-mode .app-guide,
        .dark-mode .app-guide-title,
        .dark-mode .app-guide-desc,
        .dark-mode .trans-input-container,
        .dark-mode .trans-result-container,
        .dark-mode .trans-source-text,
        .dark-mode .trans-target-text,
        .dark-mode .language-selector,
        .dark-mode .tab-item,
        .dark-mode .operation-item {
            color: #e0e0e0 !important;
            background-color: #1e1e1e !important;
        }

        /* 优化输入框和结果框 */
        .dark-mode .trans-input,
        .dark-mode .trans-result {
            background-color: #2d2d2d !important;
            color: #e0e0e0 !important;
            border: 1px solid #444 !important;
        }

        /* 优化按钮 */
        .dark-mode .btn,
        .dark-mode .operation-btn,
        .dark-mode .language-item {
            background-color: #333 !important;
            color: #e0e0e0 !important;
            border: 1px solid #555 !important;
        }

        /* 优化悬停效果 */
        .dark-mode .btn:hover,
        .dark-mode .operation-btn:hover,
        .dark-mode .language-item:hover {
            background-color: #444 !important;
        }

        /* 优化分割线 */
        .dark-mode .split-line {background-color: #444 !important;}
    `;

    // 添加样式到页面
    const styleElement = document.createElement('style');
    styleElement.textContent = darkModeCSS;
    document.head.appendChild(styleElement);

    // 创建切换按钮
    const createToggleButton = () => {
        const button = document.createElement('button');
        button.innerHTML = '🌙';
        button.style.cssText = `
            position: fixed;right: 50px;top: 50%;
            transform: translateY(-50%);
            width: 48px;height: 48px;
            border-radius: 50%;
            background-color: #f5f5f5;color: #333;
            border: none;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            cursor: pointer;
            font-size: 24px;
            z-index: 9999;
            transition: all 0.3s ease;
        `;

        // 鼠标悬停效果
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-50%) scale(1.1)';
            button.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(-50%) scale(1)';
            button.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
        });

        // 切换功能
        button.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            button.innerHTML = isDarkMode ? '☀️' : '🌙';

            // 保存设置
            GM_setValue('darkMode', isDarkMode);
        });

        return button;
    };

    // 初始化
    const init = () => {
        // 添加切换按钮
        const toggleButton = createToggleButton();
        document.body.appendChild(toggleButton);

        // 恢复之前的设置
        const isDarkMode = GM_getValue('darkMode', false);
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            toggleButton.innerHTML = '☀️';
        }
    };

    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();