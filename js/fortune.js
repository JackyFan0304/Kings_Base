// js/fortune.js

/**
 * FortuneApp (每日運勢模組)
 * * @description 採用單例模式 (Singleton) 封裝，解決全域汙染與效能問題。
 * 包含自動快取 DOM 元素與防呆機制。
 */
const FortuneApp = {
    // 1. DOM 元素快取池 (避免重複查詢)
    els: {
        modal: null,
        type: null,
        poem: null,
        explain: null
    },

    // 2. 籤詩資料庫
    data: [
        { type: "大吉", poem: "代碼無蟲行大運<br>需求明確不改單", explain: "今日適合發布新版本，所有測試將一次通過，客戶非常滿意。" },
        { type: "中吉", poem: "邏輯清晰思緒通<br>重構順利解迷蹤", explain: "適合整理舊程式碼，你會發現困擾已久的 Bug 解法。" },
        { type: "小吉", poem: "咖啡一杯精神爽<br>會議縮短效率長", explain: "工作平順，雖然有小插曲，但都能用既有工具解決。" },
        { type: "末吉", poem: "需求變更心勿急<br>備份存檔是第一", explain: "可能會遇到需求改動，記得先 Commit 再修改，保持耐心。" },
        { type: "兇", poem: "伺服器火燒連環<br>備份還原也困難", explain: "今日不宜進行重大部署，建議在 Local 端多測幾次，早點下班。" }
    ],

    /**
     * 初始化 DOM 元素 (Lazy Load 模式)
     * 只有在第一次使用時才會去抓取 ID，確保效能與安全性
     */
    initEls() {
        if (this.els.modal) return true; // 如果已經抓過，就直接回傳

        this.els.modal = document.getElementById('fortune-modal');
        this.els.type = document.getElementById('fortune-type');
        this.els.poem = document.getElementById('fortune-poem');
        this.els.explain = document.getElementById('fortune-explain');

        // 安全性檢查：如果找不到 Modal，報錯並停止
        if (!this.els.modal || !this.els.type || !this.els.poem) {
            console.error("❌ FortuneApp Error: 找不到必要的 HTML ID。請檢查 index.html 是否包含 'fortune-modal', 'fortune-type' 等 ID。");
            return false;
        }
        return true;
    },

    /**
     * 執行抽籤
     */
    draw(event) {
        if (event) event.stopPropagation();

        // 確保 DOM 元素已載入
        if (!this.initEls()) return;

        // 隨機邏輯
        const resultIndex = Math.floor(Math.random() * this.data.length);
        const result = this.data[resultIndex];

        // 更新畫面
        this.els.type.textContent = result.type;
        this.els.poem.innerHTML = result.poem; // 注意：innerHTML 有 XSS 風險，但在內部靜態資料下是安全的
        this.els.explain.textContent = result.explain;

        // 顯示 Modal
        this.els.modal.classList.remove('hidden');
    },

    /**
     * 關閉 Modal
     */
    close() {
        if (!this.initEls()) return;
        this.els.modal.classList.add('hidden');
    }
};

// 為了相容 HTML 中的 onclick="drawFortune(event)"，將方法掛載回 window
// 這樣你不需要改動 HTML 結構
window.drawFortune = (e) => FortuneApp.draw(e);
window.closeFortuneModal = () => FortuneApp.close();