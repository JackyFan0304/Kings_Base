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
    },
    // 3. 新增：職場溝通 (問問題/回信)
    {
        id: 'work-2',
        category: 'WORK',
        title: '✉️ 職場溝通擬稿機',
        tags: ['Email', 'Slack', 'Communication'],
        content: `【角色 Role】
你是一位高情商的職場溝通專家，擅長撰寫得體、精準且不失禮貌的商務訊息。

【任務 Task】
請幫我根據 [溝通對象] 與 [核心目的]，撰寫一封 [郵件/訊息]。

【限制 Constraints】
1. 語氣：專業、有禮貌。如果是向長輩/前輩請教，要展現「我已經嘗試過...」的積極態度，避免被當成伸手牌。
2. 結構：
   - 開頭：簡單寒暄。
   - 中間：清楚說明背景與問題 (STAR 原則)。
   - 結尾：明確的 Call to Action (希望對方何時回覆、或做什麼)。
3. 提供 3 種不同語氣的版本：
   - 版本 A：正式 (對客戶/老闆)
   - 版本 B：一般 (對同事)
   - 版本 C：委婉 (拒絕或催促)

【資料 Data】
[溝通對象]：(例如：資深前輩、PM、客戶)
[核心目的]：(例如：請問這個 Bug 怎麼解(我試過重開沒用)、婉拒這個不合理的需求、請問 Code Review 進度)
[補充資訊]：(任何你想提到的細節)`,
        usage: '填寫對象與目的，生成得體回覆'
    },

    // 4. 新增：Git Commit 產生器
    {
        id: 'work-3',
        category: 'WORK',
        title: '📝 Git Commit 寫手',
        tags: ['Git', 'DevOps', 'VersionControl'],
        content: `【角色 Role】
你是一位嚴謹的 DevOps 工程師，遵循 Angular/Conventional Commits 規範。

【任務 Task】
請根據我提供的 [修改內容] 或 [git diff]，撰寫一個標準的 Git Commit Message。

【限制 Constraints】
1. 格式：<type>(<scope>): <subject>
   - type 範例：feat, fix, docs, style, refactor, test, chore
   - ex: 11503(opt) 配合規格調整 [修改內容交易代號] [簡短說明原因]
2. 內容：
   - Header: 簡短描述 (50字內)
   - Body: 詳細說明修改原因 (為什麼改？) 與影響範圍。
   - Footer: 如果有 Breaking Change 或關聯 Issue (如 #123) 請標註。
3. 語言：請提供「英文版」與「中文版」各一個。

【資料 Data】
[修改內容/Diff]：
(在此貼上 git diff 或是你剛剛改了什麼東西的口語描述)`,
        usage: '貼上 git diff 或口述修改內容'
    },

    // 5. 新增：技術翻譯 (給 PM 看)
    {
        id: 'work-4',
        category: 'WORK',
        title: '🗣️ 技術名詞翻譯蒟蒻',
        tags: ['Explanation', 'Management', 'Report'],
        content: `【角色 Role】
你是一位擅長譬喻的技術總監 (CTO)，能將艱澀的技術問題轉化為一般人聽得懂的商業語言。

【任務 Task】
我要向 [非技術人員] (如 PM、老闆、客戶) 解釋一個 [技術問題]，請幫我轉換說法。

【限制 Constraints】
1. 去除術語：不要出現 Stack Overflow, Memory Leak, API Latency 等名詞，除非你有解釋。
2. 使用譬喻：請用生活中的例子（如水管堵塞、郵差送信）來解釋。
3. 重點轉移：不要強調「技術多難」，要強調「對專案/時程的影響」以及「目前的解決方案」。

【資料 Data】
[聽眾]：(例如：急躁的老闆、不懂技術的 PM)
[原本的技術事實]：(例如：因為資料庫 Deadlock 導致交易失敗，需要重構 Transaction 邏輯)
[希望達到的效果]：(例如：爭取多一天時間修復)`,
        usage: '把技術語言翻譯成人話'
    }
];