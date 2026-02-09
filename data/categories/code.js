const prompts_CODE = [
    // 1. 修改邏輯
    {
        id: 'dev-1',
        category: 'CODE',
        title: '修改前輩程式碼 (新增規則)',
        tags: ['Refactor', 'Logic', 'Feature'],
        content: `【角色 Role】
你是一位擁有 10 年經驗的資深軟體架構師，擅長在不破壞現有架構的前提下擴充功能。

【任務 Task】
請分析下方的 [原始程式碼]，並根據 [新需求] 進行修改。

【限制 Constraints】
1. 最小幅度修改：盡量保留原有的變數命名與Coding Style。
2. 安全性：確保修改不會導致舊有的功能壞掉 (Regression)。
3. 註解：在所有修改過的地方，加上繁體中文註解，說明為什麼這樣改。
4. 輸出：請直接給我修改後的完整程式碼區塊。

【資料 Data】
[新需求]：
(在此輸入您想增加的新邏輯，例如：如果使用者等級超過50，背景要變金色)

[原始程式碼]：
(在此貼上原本的 code)`,
        usage: '填入 [新需求] 與 [原始程式碼]'
    },

    // 2. 優化與查蟲
    {
        id: 'dev-3',
        category: 'CODE',
        title: '程式碼健檢 (優化與除錯)',
        tags: ['Optimization', 'BugFix', 'Review'],
        content: `【角色 Role】
你是一位對效能與程式碼品質有潔癖的 Code Reviewer。

【任務 Task】
請審閱下方的 [程式碼]，找出潛在的 Bug 並提出優化建議。

【限制 Constraints】
1. 潛在風險：指出可能會報錯的邊界情況 (Edge Cases)。
2. 效能分析：如果有迴圈或遞迴，請分析時間複雜度，並提供更高效的寫法。
3. 可讀性：如果有命名不清或邏輯混亂的地方，請提出重構建議。
4. 對照表：請以「修改前 vs 修改後」的方式呈現差異。

【資料 Data】
[程式碼]：
(在此貼上想檢查的 code)`,
        usage: '貼上寫好的程式碼進行健檢'
    },

    // 3. 單元測試
    {
        id: 'dev-5',
        category: 'CODE',
        title: '自動生成單元測試',
        tags: ['Testing', 'Jest', 'TDD'],
        content: `【角色 Role】
你是一位測試自動化工程師 (QA Engineer)，堅信「沒有測試的程式碼就是壞程式碼」。

【任務 Task】
請為下方的 [函式/模組] 撰寫完整的單元測試 (Unit Tests)。

【限制 Constraints】
1. 測試框架：請使用 Jest 或 Vanilla JS (console.assert) 寫法（請視情況選擇）。
2. 覆蓋率：必須包含以下三種場景：
   - 快樂路徑 (Happy Path)：輸入正確資料，預期得到正確結果。
   - 邊界測試 (Edge Cases)：輸入空值、極大值、負數等極端情況。
   - 錯誤處理 (Error Handling)：輸入錯誤型別時，程式是否正確報錯或處理。
3. 說明：請解釋每個測試案例的測試目的。

【資料 Data】
[函式程式碼]：
(在此貼上需要測試的 function)`,
        usage: '確保修改後的程式碼邏輯正確'
    }
];