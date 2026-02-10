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

// ==========================================
// 創作者與娛樂動態牆 (YouTube, Twitch, Steam)
// ==========================================

const CREATOR_CONFIG = {
    // 您的 YouTube Channel ID
    youtubeChannelId: 'UCR6zgXELCvRMsD46NeKD3Bw', 
    // 您的 Twitch ID
    twitchUsername: 'Lunge_games'
};

// 全域變數
let currentVideoId = null;
let steamGames = [];
let currentSteamIndex = 0;

// 設定預設影片 ID (恢復備案功能)
const FALLBACK_VIDEO_ID = 'RCKkKOeMy88';

document.addEventListener('DOMContentLoaded', () => {
    initYouTube();
    initTwitch();
    initSteamDeals();
});

// ==========================================
// 1. YouTube 抓取邏輯 (恢復保底機制 + 彈窗播放)
// ==========================================
// ... (前面保留 handleCardClick, handleItemClick 等原有代碼)

// ==========================================
// 1. YouTube 抓取邏輯 (新增：過濾直播 + 彈窗播放)
// ==========================================
async function initYouTube() {
    const skeleton = document.getElementById('yt-skeleton');
    const thumbImg = document.getElementById('yt-thumbnail');
    
    // 預設先填入備用 ID
    currentVideoId = FALLBACK_VIDEO_ID;

    if (!CREATOR_CONFIG.youtubeChannelId) {
        skeleton.innerText = 'NO CHANNEL ID';
        return;
    }

    const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CREATOR_CONFIG.youtubeChannelId}&t=${Date.now()}`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.items && data.items.length > 0) {
            // [修改] 新增篩選邏輯：過濾掉標題包含 "Live", "直播", "Stream" 的項目
            // 避免 RSS 抓到最新的直播存檔而非正式影片
            const videoItems = data.items.filter(item => {
                const title = item.title.toLowerCase();
                return !title.includes('live') && !title.includes('直播') && !title.includes('stream');
            });

            // 如果篩選後有影片，取第一個；如果沒影片(可能全是直播)，只好退而求其次取原始資料的第一個
            const latestVideo = videoItems.length > 0 ? videoItems[0] : data.items[0];
            
            const videoLink = latestVideo.link;
            const videoGuid = latestVideo.guid;
            
            // ... (原本的 ID 解析邏輯保留) ...
            let parsedId = null;
            try {
                const urlObj = new URL(videoLink);
                parsedId = urlObj.searchParams.get('v');
            } catch (urlErr) {}

            if (!parsedId && videoGuid) {
                const guidMatch = videoGuid.match(/video:(.+)/);
                if (guidMatch) parsedId = guidMatch[1];
            }

            if (parsedId) {
                currentVideoId = parsedId;
                updateYouTubeUI(currentVideoId, skeleton, thumbImg);
            }
        }
        // ... (catch error logic) ...
    } catch (error) {
        console.error('YouTube Fetch Error:', error);
        updateYouTubeUI(currentVideoId, skeleton, thumbImg);
    }
}

// [修改] 點擊播放時改為「彈出式視窗 (Modal)」，嘗試解決 153 錯誤
function loadYoutubeVideo() {
    if (!currentVideoId) {
        alert('影片載入中...');
        return;
    }

    // 1. 建立全螢幕遮罩 (背景變暗)
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm transition-opacity duration-300';
    modalOverlay.onclick = (e) => {
        if (e.target === modalOverlay) document.body.removeChild(modalOverlay);
    };

    // 2. 建立影片容器 (螢幕中央 60% 寬度)
    const videoContainer = document.createElement('div');
    // w-[90%] md:w-[60%] 控制寬度，aspect-video 保持 16:9
    videoContainer.className = 'relative w-[95%] md:w-[60%] aspect-video bg-black rounded-xl shadow-2xl overflow-hidden border border-white/10';

    // 3. 建立 Iframe
    const iframe = document.createElement('iframe');
    const origin = window.location.origin.replace(/\/$/, '');
    
    // origin 與 widget_referrer 是解決 API 限制的關鍵參數
    iframe.src = `https://www.youtube.com/embed/${currentVideoId}?autoplay=1&rel=0&enablejsapi=1&origin=${origin}&widget_referrer=${origin}`;
    iframe.title = 'YouTube video player';
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.className = 'w-full h-full';

    // 4. 關閉按鈕
    const closeBtn = document.createElement('button');
    closeBtn.innerText = '✕';
    closeBtn.className = 'absolute -top-10 right-0 text-white text-3xl font-bold hover:text-red-500 transition-colors';
    closeBtn.onclick = () => document.body.removeChild(modalOverlay);

    // 5. 組合並加入頁面
    videoContainer.appendChild(iframe);
    videoContainer.appendChild(closeBtn);
    modalOverlay.appendChild(videoContainer);
    document.body.appendChild(modalOverlay);
}

// 輔助函式：更新 YouTube UI
function updateYouTubeUI(videoId, skeleton, thumbImg) {
    if (!videoId) return;
    thumbImg.src = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
    skeleton.style.display = 'none';
    
    // 確保縮圖顯示 (如果之前被 iframe 隱藏過)
    const thumbContainer = document.getElementById('yt-thumbnail-container');
    if (thumbContainer) thumbContainer.style.display = 'block';
}

// 修改：點擊載入 iframe 改為「彈出式視窗 (Modal)」
// 目的：嘗試繞過嵌入限制，並提供更好的觀影體驗
function loadYoutubeVideo() {
    if (!currentVideoId) {
        alert('影片載入中...');
        return;
    }

    // 1. 建立遮罩背景 (背景變暗)
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300';
    modalOverlay.onclick = function(e) {
        // 點擊背景區域時關閉
        if (e.target === modalOverlay) {
            document.body.removeChild(modalOverlay);
        }
    };

    // 2. 建立影片容器 (螢幕中央 60%)
    const videoContainer = document.createElement('div');
    // w-[90%] md:w-[60%]: 手機版寬度90%，電腦版寬度60%
    // aspect-video: 保持 16:9 比例
    videoContainer.className = 'relative w-[90%] md:w-[60%] aspect-video bg-black rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/20';

    // 3. 建立 Iframe
    const iframe = document.createElement('iframe');
    const origin = window.location.origin.replace(/\/$/, '');
    
    // 參數說明：autoplay=1 自動播放, rel=0 不顯示推薦, origin 修正 API 限制
    iframe.src = `https://www.youtube.com/embed/${currentVideoId}?autoplay=1&rel=0&enablejsapi=1&origin=${origin}&widget_referrer=${origin}`;
    iframe.title = 'YouTube video player';
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.className = 'w-full h-full';

    // 4. 建立關閉按鈕 (提升 UX)
    const closeBtn = document.createElement('button');
    closeBtn.innerText = '✕';
    closeBtn.className = 'absolute top-[-40px] right-0 text-white text-2xl font-bold hover:text-red-500 transition-colors';
    closeBtn.onclick = () => document.body.removeChild(modalOverlay);

    // 5. 組裝並插入 DOM
    videoContainer.appendChild(iframe);
    videoContainer.appendChild(closeBtn); // 將關閉按鈕放在容器旁或內
    modalOverlay.appendChild(videoContainer);
    document.body.appendChild(modalOverlay);
}

// ==========================================
// 2. Twitch 偵測邏輯 (維持不變)
// ==========================================
async function initTwitch() {
    const gameEl = document.getElementById('twitch-game');
    const statusBadge = document.getElementById('twitch-status-badge');
    const titleEl = document.getElementById('twitch-title');
    const user = CREATOR_CONFIG.twitchUsername;

    if (!user) return;

    const gameUrl = `https://decapi.me/twitch/game/${user}`;
    const titleUrl = `https://decapi.me/twitch/title/${user}`;
    const uptimeUrl = `https://decapi.me/twitch/uptime/${user}`;

    try {
        const [gameRes, titleRes, uptimeRes] = await Promise.all([
            fetch(gameUrl), fetch(titleUrl), fetch(uptimeUrl)
        ]);

        const gameName = await gameRes.text();
        const streamTitle = await titleRes.text();
        const uptime = await uptimeRes.text();

        gameEl.innerText = gameName || 'Not Playing';
        titleEl.innerText = streamTitle;

        const isLive = uptime && !uptime.includes('offline') && !uptime.includes('not live');

        if (isLive) {
            statusBadge.innerText = '🔴 LIVE';
            statusBadge.className = 'px-2 py-1 text-[10px] font-bold rounded bg-red-600 text-white animate-pulse shadow-lg';
            statusBadge.closest('.rounded-3xl').classList.add('border-purple-500');
        } else {
            statusBadge.innerText = '⚫ OFFLINE';
            statusBadge.className = 'px-2 py-1 text-[10px] font-bold rounded bg-gray-200 dark:bg-gray-700 text-gray-500';
        }
    } catch (error) {
        console.error('Twitch Fetch Error:', error);
    }
}

// ==========================================
// 3. Steam 遊戲推薦 (確認移除遮罩)
// ==========================================
async function initSteamDeals() {
    const container = document.getElementById('steam-carousel');
    
    container.style.transition = 'opacity 0.5s ease-in-out';
    
    const apiUrl = 'https://www.cheapshark.com/api/1.0/deals?storeID=1&sortBy=Metacritic&onSale=1&pageSize=10';

    try {
        const response = await fetch(apiUrl);
        steamGames = await response.json();

        if (steamGames.length > 0) {
            renderSteamGame(0);
            
            setInterval(() => {
                currentSteamIndex = (currentSteamIndex + 1) % steamGames.length;
                renderSteamGame(currentSteamIndex);
            }, 6000);
        } else {
            container.innerHTML = '<div class="absolute inset-0 flex items-center justify-center text-gray-500 font-pixel">NO DEALS FOUND</div>';
        }
    } catch (error) {
        console.error('Steam Fetch Error:', error);
        container.innerHTML = '<div class="absolute inset-0 flex items-center justify-center text-gray-500 font-pixel">API ERROR</div>';
    }
}

function renderSteamGame(index) {
    const game = steamGames[index];
    const container = document.getElementById('steam-carousel');
    
    container.style.opacity = '0';
    
    setTimeout(() => {
        const savings = Math.round(game.savings);
        const steamAppId = game.steamAppID;
        const imageUrl = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${steamAppId}/header.jpg`;

        // 修改：此處已確認移除所有 bg-gradient-to-t 或 from-black 相關樣式
        // 僅保留絕對定位 (absolute bottom-0) 與內距 (p-4)，確保文字清晰且無背景遮擋
        const html = `
            <a href="https://store.steampowered.com/app/${steamAppId}" target="_blank" class="block w-full h-full relative group">
                <img src="${imageUrl}" alt="${game.title}" 
                     class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                     onerror="this.src='${game.thumb}'">
                
                <div class="absolute bottom-0 left-0 w-full p-4">
                    <h3 class="text-white font-bold font-pixel text-sm md:text-base truncate mb-1 shadow-black drop-shadow-md">
                        ${game.title}
                    </h3>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-2">
                            <span class="bg-green-500 text-white text-xs font-bold px-1.5 rounded">-${savings}%</span>
                            <span class="text-gray-300 line-through text-xs">$${game.normalPrice}</span>
                            <span class="text-neon-cyan font-bold text-sm">$${game.salePrice}</span>
                        </div>
                        <div class="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                            <span>★</span>
                            <span>${game.metacriticScore || 'N/A'}</span>
                        </div>
                    </div>
                </div>
            </a>
        `;
        
        container.innerHTML = html;
        container.style.opacity = '1';
        
    }, 500); 
}