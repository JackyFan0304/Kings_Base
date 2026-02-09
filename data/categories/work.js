const prompts_WORK = [
    {
        id: 'dev-4',
        category: 'WORK',
        title: '除錯偵探 (Log 埋設指南)',
        tags: ['Debug', 'Logging', 'Console'],
        content: `【角色 Role】
你是一位經驗豐富的除錯專家 (Debugging Expert)，擅長透過 Log 追蹤問題根源。

【任務 Task】
我的程式執行不如預期，請指導我如何偵錯 (Debug)。

【限制 Constraints】
1. 檔案需求：請告訴我，為了幫我解決問題，你還需要看到哪些相關檔案？
2. Log 策略：請具體告訴我應該在第幾行插入 \`console.log\`，以及建議印出什麼變數來檢查狀態。
3. 觀察點：請告訴我執行後，應該在瀏覽器的 Console 面板看到什麼資訊才算正常？
4. 可能原因：根據目前的描述，列出 3 個最可能導致錯誤的原因。

【資料 Data】
[問題描述]：
(例如：點擊按鈕後沒有反應，或是畫面跑版)

[目前程式碼片段]：
(在此貼上相關的 code)`,
        usage: '描述問題並貼上相關代碼'
    },
    {
        id: 'work-1',
        category: 'WORK',
        title: '會議記錄總結',
        tags: ['Meeting', 'Summary'],
        content: `你是一位專業的行政秘書。請根據以下的會議逐字稿，整理出一份「會議紀錄」。
格式要求：
1. 會議主題與時間
2. 關鍵決策 (Decisions Made)
3. 待辦事項 (Action Items) - 包含負責人
4. 下次會議重點

逐字稿如下：
[貼上文字]`,
        usage: '快速整理冗長會議'
    }
];