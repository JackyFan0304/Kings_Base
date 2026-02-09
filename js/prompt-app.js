document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('prompts-container');
    const searchInput = document.getElementById('search-input');
    const tabs = document.querySelectorAll('.category-tab');
    
    let currentCategory = 'ALL';
    let searchQuery = '';

    // 1. 渲染卡片函式
    function renderPrompts() {
        container.innerHTML = ''; // 清空容器
        
        // 篩選資料
        const filteredData = promptData.filter(item => {
            const matchCategory = currentCategory === 'ALL' || item.category === currentCategory;
            const matchSearch = item.title.toLowerCase().includes(searchQuery) || 
                              item.tags.some(tag => tag.toLowerCase().includes(searchQuery));
            return matchCategory && matchSearch;
        });

        // 產生 HTML
        if (filteredData.length === 0) {
            container.innerHTML = `<div class="col-span-full text-center py-10 opacity-50 font-pixel">找不到相關筆記... 👾</div>`;
            return;
        }

        filteredData.forEach(prompt => {
            const card = document.createElement('div');
            // 設定顏色變數 (根據分類)
            let borderColorClass = '';
            if(prompt.category === 'CODE') borderColorClass = 'border-emerald-400';
            else if(prompt.category === 'WORK') borderColorClass = 'border-blue-400';
            else if(prompt.category === 'LEARN') borderColorClass = 'border-purple-400';
            else borderColorClass = 'border-gray-400';

            card.className = `bg-soft-white dark:bg-dark-slate rounded-xl p-5 border-l-4 ${borderColorClass} shadow-md hover:shadow-lg transition-all hover:-translate-y-1 relative group flex flex-col h-full`;
            
            card.innerHTML = `
                <div class="flex justify-between items-start mb-3">
                    <span class="text-xs font-bold px-2 py-1 rounded bg-gray-100 dark:bg-black/30 text-gray-500 font-pixel">${prompt.category}</span>
                    <button onclick="event.stopPropagation(); copyToClipboard('${prompt.id}')" class="text-gray-400 hover:text-neon-cyan transition-colors p-1" title="複製 Prompt">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    </button>
                </div>
                <h3 class="text-lg font-bold mb-2 text-rose-gray dark:text-gray-100 font-pixel line-clamp-1">${prompt.title}</h3>
                <div class="flex flex-wrap gap-2 mb-4">
                    ${prompt.tags.map(tag => `<span class="text-xs text-gray-500 opacity-75">#${tag}</span>`).join('')}
                </div>
                <div onclick="openModal('${prompt.id}')" class="bg-gray-50 dark:bg-black/20 p-3 rounded text-sm text-gray-600 dark:text-gray-400 font-mono h-24 overflow-hidden relative cursor-pointer hover:bg-gray-100 dark:hover:bg-black/40 transition-colors">
                    ${prompt.content.substring(0, 100)}...
                    <div class="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-gray-50 dark:from-dark-slate/50 to-transparent pointer-events-none"></div>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 bg-black/10 transition-opacity">
                        <span class="bg-black/70 text-white text-xs px-2 py-1 rounded font-pixel">點擊查看完整</span>
                    </div>
                </div>
                
                <p class="mt-auto pt-3 text-xs text-muted-rose dark:text-neon-cyan opacity-80">💡 用法: ${prompt.usage}</p>
            `;
            container.appendChild(card);
        });
    }

    // 2. 分類切換邏輯
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // 移除所有 active 狀態
            tabs.forEach(t => {
                t.classList.remove('bg-muted-rose', 'text-white', 'dark:bg-neon-blue', 'dark:text-dark-navy');
                t.classList.add('hover:bg-gray-200');
            });
            // 加入 active 狀態
            tab.classList.remove('hover:bg-gray-200');
            tab.classList.add('bg-muted-rose', 'text-white', 'dark:bg-neon-blue', 'dark:text-dark-navy');
            
            currentCategory = tab.dataset.category;
            renderPrompts();
        });
    });

    // 3. 搜尋邏輯
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderPrompts();
    });

    // 初始渲染
    renderPrompts();
});

// 4. 全域複製功能
function copyToClipboard(id) {
    const item = promptData.find(p => p.id === id);
    if (!item) return;

    navigator.clipboard.writeText(item.content).then(() => {
        showToast(); // 顯示 Toast
    }).catch(err => {
        console.error('複製失敗:', err);
        alert('複製失敗，請手動複製');
    });
}

// 顯示 Toast 動畫
function showToast() {
    const toast = document.getElementById('copy-toast');
    
    // 重置動畫狀態
    toast.classList.remove('hidden', 'toast-exit');
    toast.classList.add('toast-enter');
    
    // 2秒後消失
    setTimeout(() => {
        toast.classList.remove('toast-enter');
        toast.classList.add('toast-exit');
        
        // 動畫跑完後隱藏
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }, 2000);
}

// 5. 開啟 Modal (顯示完整內容)
function openModal(id) {
    const item = promptData.find(p => p.id === id);
    if (!item) return;

    // 填充資料
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-content').textContent = item.content;
    document.getElementById('modal-usage').textContent = `💡 用法: ${item.usage}`;
    
    // 填充 Tags
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = item.tags.map(tag => 
        `<span class="text-xs px-2 py-0.5 rounded bg-gray-200 dark:bg-black/40 text-gray-500 font-pixel">#${tag}</span>`
    ).join('');

    // 設定 Modal 內的複製按鈕
    const modalCopyBtn = document.getElementById('modal-copy-btn');
    modalCopyBtn.onclick = () => copyToClipboard(id);

    // 顯示視窗
    document.getElementById('prompt-modal').classList.remove('hidden');
    // 禁止背景捲動
    document.body.style.overflow = 'hidden';
}

// 6. 關閉 Modal
function closeModal() {
    document.getElementById('prompt-modal').classList.add('hidden');
    // 恢復背景捲動
    document.body.style.overflow = 'auto';
}

// 支援 ESC 鍵關閉視窗
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});