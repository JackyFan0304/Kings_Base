// 簡單的點擊互動
function handleCardClick(type) {
    if (type === 'tools') {
        alert('🧰 工具箱功能開發中...\n預計加入：匯率計算機、JSON 格式化工具');
    } else if (type === 'travel') {
        alert('✈️ 旅遊地圖功能開發中...\n預計加入：東京行程表、Google Maps 整合');
    }
}

// 點擊清單項目的導航
function handleItemClick(type) {
    if (type === 'prompt-notes') {
        window.location.href = 'prompts.html';
    } else {
        console.log('Clicked:', type);
    }
}