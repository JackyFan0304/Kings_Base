/**
 * PROMPT 資料總匯
 * * 這裡負責將分散在 data/categories/ 資料夾中的各個分類檔案合併。
 * 這樣以後要新增分類，只要在 HTML 引入新檔案，並在這裡加入即可。
 */

// 使用 ES6 的 Spread Operator (...) 將三個陣列合併成一個大陣列
const promptData = [
    ...prompts_CODE,
    ...prompts_WORK,
    ...prompts_LEARN,
	...prompts_TRAVEL
];

console.log(`✅ 成功載入 ${promptData.length} 則 Prompt 資料`);