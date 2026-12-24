const isLocalFlask = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const baseUrl = isLocalFlask ? window.location.origin : 'https://api.poseidonllp.com';
const POSEIDON_FRONTEND_BUILD = '20261129-report-export';
console.info(`[Poseidon] frontend build ${POSEIDON_FRONTEND_BUILD}`);
const API_KEY = ''; // FMP key is server-side only.
const BASE_URL = `${baseUrl}/api/fmp/`;
const ALTERNATE_URL = `${BASE_URL}fmp-articles`;

document.addEventListener('DOMContentLoaded', () => {
    // 頁面載入後，所有需要「綁定」到頁面元素上的功能都在這裡統一執行
    setupThemeToggle();
    // initNewsSection();
    // initSearchAndFilters();
});
function setupThemeToggle() {
    const themeToggleButton = document.getElementById('theme-toggle-button');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;
    const sunIcon = '/static/img/sun.png';
    const moonIcon = '/static/img/moon.png';

    const applyTheme = (theme) => {
        if (theme === 'light') {
            body.classList.add('light-mode');
            themeIcon.src = moonIcon;
        } else {
            body.classList.remove('light-mode');
            themeIcon.src = sunIcon;
        }
    };

    const toggleTheme = () => {
        const newTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        applyTheme(newTheme);
    };

    // 頁面載入時檢查儲存的主題
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    // 加上點擊事件
    if(themeToggleButton) {
        themeToggleButton.addEventListener('click', (e) => {
            e.preventDefault();
            toggleTheme();
        });
    }
}

//////News////
// 獲取股票新聞函數
// let isUsingAlternateSource = false; //
// const NEWS_PER_PAGE = 10; // 每頁新聞數量
// const MAX_VISIBLE_PAGES = 5;
//
// const toggleNewsSourceBtn = document.getElementById("toggle-news-source");
// if (toggleNewsSourceBtn) {
//     toggleNewsSourceBtn.addEventListener("click", async () => {
//         isUsingAlternateSource = !isUsingAlternateSource;
//
//         await loadNews();
//
//         const filterInputs = document.querySelector(".filter-inputs");
//         const toggleButton = document.getElementById("toggle-news-source");
//         const messageId = 'fmp-login-message';
//
//         if (isUsingAlternateSource) {
//             filterInputs.style.display = "none";
//             toggleButton.textContent = "切換至 原始 新聞來源";
//
//             if (!document.getElementById(messageId)) {
//                 const message = document.createElement("div");
//                 message.id = messageId;
//                 message.textContent = "帳號 : poseidon@poseidonllp.com  密碼 : poseidon52369168";
//                 message.style.marginTop = "10px";
//                 toggleButton.insertAdjacentElement("afterend", message);
//             }
//         } else {
//             filterInputs.style.display = "flex";
//             toggleButton.textContent = "切換至 FMP 新聞來源";
//
//             const existingMessage = document.getElementById(messageId);
//             if (existingMessage) {
//                 existingMessage.remove();
//             }
//         }
//     });
// }
//
// async function fetchStockNews(category = "all", symbol = "", date = "") {
//     let url;
//
//     if (isUsingAlternateSource) {
//         // 維持原始不變
//         url = `${ALTERNATE_URL}`;
//     } else {
//         if (symbol || date) {
//             // 有指定股票代碼或日期，使用特定API
//             url = `${BASE_URL}news/stock`;
//
//             if (symbol) {
//                 url += `&symbols=${encodeURIComponent(symbol)}`;
//             }
//
//             if (date) {
//                 url += `&to=${date}`;
//             }
//         } else {
//             // 無指定股票或日期，使用一般API
//             url = `${BASE_URL}news/general-latest?limit=1000`;
//         }
//     }
//
//     try {
//         const response = await fetch(url);
//         if (!response.ok) throw new Error(`Error fetching news: ${response.status}`);
//
//         let data = await response.json();
//
//         if (isUsingAlternateSource) {
//             // 轉換 fmp-articles API 格式，統一為原本 displayNews 所需要的格式
//             data = data.map(news => ({
//                 title: news.title,
//                 publishedDate: news.date,
//                 text: news.content.replace(/<[^>]+>/g, ""),
//                 url: news.link,
//                 image: news.image || "placeholder.jpg",
//                 site: news.site,
//                 tickers: news.tickers ? news.tickers.toUpperCase() : "",
//             }));
//
//             if (symbol) {
//                 data = data.filter(news => news.tickers & news.tickers.includes(symbol));
//             }
//
//             if (date) {
//                 data = data.filter(news => news.publishedDate & news.publishedDate.startsWith(date));
//             }
//         } else {
//             // 排除 seekingalpha.com 的新聞
//             data = data.filter(news => news.site !== "seekingalpha.com");
//         }
//
//         return data;
//     } catch (error) {
//         console.error("Error fetching stock news:", error);
//         return [];
//     }
// }
// /**/
// async function loadNews() {
//     let newsList = await fetchStockNews("all");
//     displayNews(newsList, 1);
//     generatePagination(newsList, 1);
//
//     // **更新按鈕文字 (加入安全檢查)**
//     const toggleBtn = document.getElementById("toggle-news-source");
//     if (toggleBtn) {
//         toggleBtn.textContent = isUsingAlternateSource
//             ? "切換至 原始 新聞來源"
//             : "切換至 FMP 新聞來源";
//     }
// }
//
// async function handleStockSearch(event) {
//     if (event.key === "Enter") {
//         const stockInput = event.target.value.trim().toUpperCase(); // 轉大寫
//         const selectedDate = document.getElementById("news-date").value; // 取得日期（如果有選）
//
//         if (!stockInput) {
//             alert("Please enter a valid stock symbol");
//             return;
//         }
//
//         // **確保 selectedDate 為 undefined 時不傳遞**
//         const newsList = await fetchStockNews("all", stockInput, selectedDate ? selectedDate : undefined);
//         displayNews(newsList, 1);
//         generatePagination(newsList, 1);
//     }
// }
//
// // 頁面加載時初始化
// document.addEventListener("DOMContentLoaded", async () => {
//     await loadNews();
// });
//
// // 顯示新聞
// function displayNews(newsList, currentPage = 1) {
//     const newsContainer = document.getElementById('news-container');
//     // ✅ 修正點：原本寫 !container 會報錯，改為 !newsContainer
//     if (!newsContainer) return;
//
//     newsContainer.innerHTML = '';
//
//     const startIndex = (currentPage - 1) * NEWS_PER_PAGE;
//     const endIndex = startIndex + NEWS_PER_PAGE;
//     const paginatedNews = newsList.slice(startIndex, endIndex);
//
//     if (paginatedNews.length === 0) {
//         newsContainer.innerHTML = '<p>No news available for the selected category.</p>';
//         return;
//     }
//
//     paginatedNews.forEach(news => {
//         const newsItem = document.createElement('div');
//         newsItem.classList.add('news-item');
//         const imageUrl = news.image || 'placeholder.jpg';
//
//         newsItem.innerHTML = `
//             <img src="${imageUrl}" alt="${news.title}" class="news-image">
//             <div class="news-content">
//                 <h3><a href="${news.url}" target="_blank">${news.title}</a></h3>
//                 <p>${news.text}</p>
//                 <a href="${news.url}" target="_blank">Read more</a>
//                 <span>${new Date(news.publishedDate).toLocaleString()}</span>
//             </div>
//         `;
//         newsContainer.appendChild(newsItem);
//     });
// }
//
// // 生成分頁按鈕
// function generatePagination(newsList, currentPage) {
//     const paginationContainer = document.getElementById('pagination-container');
//
//     if (!paginationContainer) return;
//
//     paginationContainer.innerHTML = ''; // 清空舊按鈕
//
//     const totalPages = Math.ceil(newsList.length / NEWS_PER_PAGE);
//
//     // 如果只有一頁或根本沒東西，就什麼都不要顯示，保持乾淨
//     if (totalPages <= 1) {
//         return;
//     }
//
//     // --- 步驟一：建立「上一頁」按鈕 ---
//     const prevButton = document.createElement('button');
//     prevButton.textContent = '<< Prev'; // 你想寫中文「上一頁」也行，隨便你
//     prevButton.classList.add('pagination-button');
//     // 如果是第一頁，就讓它不能按
//     if (currentPage === 1) {
//         prevButton.disabled = true;
//         prevButton.style.cursor = 'not-allowed'; // 游標也改一下，比較專業
//     }
//     prevButton.addEventListener('click', () => {
//         displayNews(newsList, currentPage - 1);
//         generatePagination(newsList, currentPage - 1);
//     });
//     paginationContainer.appendChild(prevButton);
//
//
//     // --- 步驟二：中間的數字按鈕（沿用你大部分的舊邏輯）---
//     const createPageButton = (pageNumber) => { // 把你的舊函式搬進來，作用域比較清楚
//         const button = document.createElement('button');
//         button.textContent = pageNumber;
//         button.classList.add('pagination-button');
//         if (pageNumber === currentPage) {
//             button.classList.add('active');
//         }
//         button.addEventListener('click', () => {
//             displayNews(newsList, pageNumber);
//             generatePagination(newsList, pageNumber);
//         });
//         return button;
//     };
//
//     // 建立要顯示的頁碼陣列
//     let pagesToShow = [];
//     if (totalPages <= MAX_VISIBLE_PAGES + 2) {
//         for (let i = 1; i <= totalPages; i++) {
//             pagesToShow.push(i);
//         }
//     } else {
//         pagesToShow.push(1); // 永遠顯示第一頁
//         let start = Math.max(2, currentPage - 2);
//         let end = Math.min(totalPages - 1, currentPage + 2);
//
//         // 確保視窗寬度
//         if (currentPage < 4) {
//             end = 5;
//         }
//         if (currentPage > totalPages - 3) {
//             start = totalPages - 4;
//         }
//
//         if (start > 2) {
//             pagesToShow.push('...');
//         }
//         for (let i = start; i <= end; i++) {
//             pagesToShow.push(i);
//         }
//         if (end < totalPages - 1) {
//             pagesToShow.push('...');
//         }
//         pagesToShow.push(totalPages); // 永遠顯示最後一頁
//     }
//
//     // 根據頁碼陣列產生按鈕或省略號
//     pagesToShow.forEach(page => {
//         if (page === '...') {
//             const ellipsis = document.createElement('span');
//             ellipsis.textContent = '...';
//             ellipsis.style.margin = '0 10px'; // 給省略號一點空間
//             ellipsis.style.alignSelf = 'center';
//             paginationContainer.appendChild(ellipsis);
//         } else {
//             paginationContainer.appendChild(createPageButton(page));
//         }
//     });
//
//
//     // --- 步驟三：建立「下一頁」按鈕 ---
//     const nextButton = document.createElement('button');
//     nextButton.textContent = 'Next >>'; // 同上，你想寫中文也行
//     nextButton.classList.add('pagination-button');
//     // 如果是最後一頁，就讓它不能按
//     if (currentPage === totalPages) {
//         nextButton.disabled = true;
//         nextButton.style.cursor = 'not-allowed';
//     }
//     nextButton.addEventListener('click', () => {
//         displayNews(newsList, currentPage + 1);
//         generatePagination(newsList, currentPage + 1);
//     });
//     paginationContainer.appendChild(nextButton);
// }
//
// // 初始化函數
// async function initNewsSection() {
//     const filterButtons = document.querySelectorAll('.filter-section button[data-category]');
//     let newsList = await fetchStockNews('all');
//     displayNews(newsList, 1); // 預設顯示第 1 頁
//     generatePagination(newsList, 1);
//
//     filterButtons.forEach(button => {
//         button.addEventListener('click', async () => {
//             filterButtons.forEach(btn => btn.classList.remove('active'));
//             button.classList.add('active');
//
//             const category = button.getAttribute('data-category');
//             newsList = await fetchStockNews(category);
//             displayNews(newsList, 1); // 顯示新類別的第 1 頁
//             generatePagination(newsList, 1);
//         });
//     });
// }
//
// async function handleToggleNewsSource() {
//     isUsingAlternateSource = !isUsingAlternateSource;
//     await loadNews();
//
//     const filterInputs = document.querySelector(".filter-inputs");
//     const toggleButton = document.getElementById("toggle-news-source");
//     const messageId = 'fmp-login-message';
//
//     if (isUsingAlternateSource) {
//         // --- 切換到 FMP 來源 ---
//         filterInputs.style.display = "none";
//         toggleButton.textContent = "切換至 原始 新聞來源";
//
//         if (!document.getElementById(messageId)) {
//             const message = document.createElement("div");
//             message.id = messageId;
//             message.textContent = "帳號 : poseidon@poseidonllp.com  密碼 : poseidon52369168";
//             message.style.marginTop = "10px";
//             toggleButton.insertAdjacentElement("afterend", message);
//         }
//     } else {
//         // --- 切換回原始來源 ---
//         filterInputs.style.display = "flex";
//         toggleButton.textContent = "切換至 FMP 新聞來源";
//         const existingMessage = document.getElementById(messageId);
//         if (existingMessage) {
//             existingMessage.remove();
//         }
//     }
// }
//
// // 初始化輸入框監聽
// function initSearchInput() {
//     const stockInput = document.getElementById('stock-input');
//     stockInput.addEventListener('keyup', handleStockSearch);
// }
//
// // document.getElementById("filter-by-date").addEventListener("click", async () => {
// //     const selectedDate = document.getElementById("news-date").value;
// //     const stockInput = document.getElementById("stock-input").value.trim().toUpperCase(); // 取得輸入的股票代號（如果有）
// //
// //     if (!selectedDate) {
// //         alert("請選擇日期");
// //         return;
// //     }
// //
// //     // **確保 selectedDate 為 undefined 時不傳遞**
// //     const newsList = await fetchStockNews("all", stockInput || "", selectedDate ? selectedDate : undefined);
// //     displayNews(newsList, 1);
// //     generatePagination(newsList, 1);
// // });
// //
// // document.getElementById('stock-input').addEventListener('input', function (event) {
// //     event.target.value = event.target.value.toUpperCase(); // 轉換為大寫
// // });
// //
// // document.getElementById('stock-input').addEventListener('keydown', function (event) {
// //     if (event.key === 'Enter') {
// //         // 獲取建議框容器
// //         const suggestionsContainer = document.getElementById('suggestions-container');
// //         // 執行清空建議框的操作
// //         clearSuggestions();
// //     }
// // });
//

//////////////////////////////////////////////////////////////////////////////
let activeSection = null;

function collapseSection(element) {
    const content = element.querySelector('.content');
    if (content && !element.classList.contains('fixed')) {
        content.style.maxHeight = '0px';
        content.style.opacity = '0';
        content.style.paddingTop = '0';
        content.style.paddingBottom = '0';
    }
}

function toggleSection(event, sectionId) {
    event.preventDefault();
    event.stopPropagation(); // 防止事件冒泡影響其他點擊事件

    const section = document.querySelector(sectionId);
    if (!section) {
        console.error('Section not found:', sectionId);
        return;
    }

    const overlay = document.querySelector('.overlay');
    const blurElements = document.querySelectorAll('body > *:not(.overlay):not(.navbar):not(.info-section):not(.ai-box-section):not(#compare):not(#explore-section)');

    if (activeSection && activeSection === section) {
        // 如果當前 activeSection 是被點擊的 section，那麼應該隱藏它
        hideSection(section);
        activeSection = null; // 將 activeSection 設置為 null
        overlay.classList.remove('active');
        document.body.classList.remove('modal-open');
        blurElements.forEach(el => el.classList.remove('blur-background'));
    } else {
        // 否則，關閉當前 activeSection 並顯示點擊的 section
        if (activeSection) {
            hideSection(activeSection); // 關閉當前的 activeSection
        }
        showSection(section); // 展開新的 section
        activeSection = section; // 將新展開的 section 設為 activeSection
        overlay.classList.add('active');
        document.body.classList.add('modal-open');
        blurElements.forEach(el => el.classList.add('blur-background'));
    }
}

function showSection(section) {
    section.style.display = 'block'; // 確保 section 顯示

    // 避免點擊 section 內部時觸發關閉行為
    section.addEventListener('click', (event) => {
        event.stopPropagation(); // 防止點擊時事件冒泡到 document
    });

    const content = section.querySelector('.content');
    if (content) {
        content.style.maxHeight = content.scrollHeight + 'px'; // 使用 scrollHeight 確保高度過渡
        content.style.opacity = '1';
        content.style.paddingTop = '';
        content.style.paddingBottom = '';
    }

    setTimeout(() => {
        section.classList.add('active');
        section.style.overflowY = 'auto'; // 確保展開後支援滾動
    }, 10);
}

function hideSection(section) {
    const content = section.querySelector('.content');
    if (content) {
        content.style.maxHeight = '0px'; // 設置最大高度為0，動畫隱藏
        content.style.opacity = '0';
        content.style.paddingTop = '0';
        content.style.paddingBottom = '0';
    }

    section.classList.remove('active');
    section.style.overflowY = 'hidden'; // 隱藏時移除滾動條

    // 使用 setTimeout 延遲隱藏，等待動畫結束
    setTimeout(() => {
        section.style.display = 'none'; // 動畫完成後隱藏 section
    }, 500); // 與 CSS 轉場時間匹配
}

// 當點擊 body 時，若點擊位置不在 activeSection 內，則收起 section
document.addEventListener('click', (event) => {
    // 如果沒有 activeSection，則不處理
    if (!activeSection) return;

    // 如果點擊事件發生在 activeSection 內部，則不處理
    if (activeSection.contains(event.target)) {
        return;
    }

    // 如果點擊不在 activeSection 內，則隱藏 activeSection
    hideSection(activeSection);
    activeSection = null;
    document.querySelector('.overlay').classList.remove('active');
    document.body.classList.remove('modal-open');
    document.querySelectorAll('body > *:not(.overlay):not(.navbar):not(.info-section):not(.ai-box-section):not(#compare):not(#explore-section)').forEach(el => el.classList.remove('blur-background'));
});

document.addEventListener('DOMContentLoaded', () => {
    // 只隱藏那些需要展開或動態載入的 sections
    document.querySelectorAll('#info-section, #ai_box, #jp-info-section, #tw-info-section, #eu-info-section, #kr-info-section, #hk-info-section, #cn-info-section, #compare, #explore-section').forEach(section => {
        section.style.display = 'none';
    });

    // 對於動態載入的 section，也進行預設隱藏
    const dynamicSections = document.querySelectorAll('#chat-gpt-section, #audio-transcription-section');
    dynamicSections.forEach(section => section.style.display = 'none');
});

////////////////////////////////////////////////////////////////////////////

function loadSection(sectionId) {
    const sections = {
        'income-statement': `
            <div class="section" id="income-statement">
                <h2>Income Statement</h2>
                <div class="content">  
                    <label for="period">Select Period:</label>
                    <select id="period">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRange">Select Year Range:</label>
                    <select id="yearRange" onchange="fetchIncomeStatement()">
<!--                        <option value="3">Last 3 Years</option>-->
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchIncomeStatement()">Load Statement</button>
                    <div id="incomeStatementContainer"></div>
                </div>
            </div>`,
        'balance-sheet': `
            <div class="section" id="balance-sheet">
                <h2>Balance Sheet Statements</h2>
                <div class="content scroll-container-x">
                    <label for="period_2">Select Period:</label>
                    <select id="period_2">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRange_2">Select Year Range:</label>
                    <select id="yearRange_2" onchange="fetchBalanceSheet()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchBalanceSheet()">Load Statement</button>
                    <div id="balanceSheetContainer"></div>
                </div>
            </div>`,
        'cashflow-statement': `
            <div class="section" id="cashflow-statement">
                <h2>Cashflow Statement</h2>
                <div class="content scroll-container-x">
                    <label for="period_3">Select Period:</label>
                    <select id="period_3">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRange_3">Select Year Range:</label>
                    <select id="yearRange_3" onchange="fetchCashflow()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchCashflow()">Load Statement</button>
                    <div id="cashflowContainer"></div>
                </div>
            </div>`,
        'earnings-call-transcript': `
            <div class="section" id="earnings-call-transcript">
                <h2>Earnings Call Transcript</h2>
                <div class="content">
                    <input type="number" id="yearInput" placeholder="Enter Year">
                    <input type="number" id="quarterInput" placeholder="Enter Quarter">
                    <button onclick="fetchEarningsCallTranscript()">Load Transcript</button>
                    <div class="scroll-container-y scroll-container-x" id="earningsCallTranscriptContainer">
                        <!-- Transcription content will be displayed here -->
                    </div>
                </div>
            </div>`,
        'earnings-call-calendar': marketCalendarPanelMarkup('US', 'events'),
        'historical-earnings': `
            <div class="section" id="historical-earnings">
                <h2>Historical and Future Earnings</h2>
                <div class="content">
<!--                    <input type="date" id="fromDate_1" placeholder="From Date">-->
<!--                    <input type="date" id="toDate_1" placeholder="To Date">-->
                    <button onclick="fetch_historical_earning_calendar()">Load Calendar</button>
                    <div id="historicalEarningsContainer">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'dividend-calendar': marketCalendarPanelMarkup('US', 'dividends'),
        'insider-trades': `
            <div class="section" id="insider-trades">
                <h2>Insider Trades</h2>
                <div class="content">
                    <button onclick="fetchInsiderTrades()">Load Table</button>
                    <div  id="insiderTradesContainer">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`
    };

    const sectionContainer = document.getElementById('section-container');
    sectionContainer.innerHTML = sections[sectionId] || '<p>Section not found</p>';

    document.querySelectorAll('#info-section .market-report-link').forEach(link => {
        const handler = link.getAttribute('onclick') || '';
        link.classList.toggle('active', handler.includes(`'${sectionId}'`));
    });

    sectionContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // 點選研究模組後，立即載入最合理的預設資料；控制項仍保留供進階調整。
    window.requestAnimationFrame(() => autoLoadUSReport(sectionId));
}

function autoLoadUSReport(sectionId) {
    const symbol = document.getElementById('stockSymbol')?.value.trim().toUpperCase();
    const sectionContainer = document.getElementById('section-container');
    if (!symbol) {
        const content = sectionContainer?.querySelector('.content');
        if (content) {
            content.insertAdjacentHTML('afterbegin', '<div class="market-inline-notice">請先在上方搜尋並選擇股票，再查看研究報表。</div>');
        }
        return;
    }

    const today = new Date();
    const formatDate = date => date.toISOString().slice(0, 10);
    const sixMonthsAgo = new Date(today);
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    const sixMonthsLater = new Date(today);
    sixMonthsLater.setMonth(today.getMonth() + 6);

    if (sectionId === 'earnings-call-calendar') {
        const from = document.getElementById('fromDate');
        const to = document.getElementById('toDate');
        if (from) from.value = formatDate(sixMonthsAgo);
        if (to) to.value = formatDate(sixMonthsLater);
    }
    if (sectionId === 'dividend-calendar') {
        const from = document.getElementById('fromDate_2');
        const to = document.getElementById('toDate_2');
        if (from) from.value = formatDate(sixMonthsAgo);
        if (to) to.value = formatDate(sixMonthsLater);
    }

    const loaders = {
        'income-statement': fetchIncomeStatement,
        'balance-sheet': fetchBalanceSheet,
        'cashflow-statement': fetchCashflow,
        'earnings-call-transcript': fetchEarningsCallTranscript,
        'earnings-call-calendar': fetchEarningsCallCalendar,
        'historical-earnings': fetch_historical_earning_calendar,
        'dividend-calendar': fetch_stock_dividend_calendar,
        'insider-trades': fetchInsiderTrades
    };
    if (typeof loaders[sectionId] === 'function') loaders[sectionId]();
}

const REGIONAL_MARKET_WORKSPACES = {
    JP: { section: 'jp-info-section', title: 'Japan Equities', subtitle: '日股報價、財報與法說會研究工作區', input: 'jpStockSymbol', button: 'jpStockButton', suggestions: 'suggestionsJP', output: 'outputSymbolJP', profile: 'companyProfileContainerJP', price: 'PriceContainerJP', report: 'section-container-JP', placeholder: '例如 7203、6758', pattern: '[0-9]*', fetchStock: 'fetchJPStock', loadSection: 'loadSectionJP' },
    TW: { section: 'tw-info-section', title: 'Taiwan Equities', subtitle: '台股上市櫃報價、財報與法說會研究工作區', input: 'twStockSymbol', button: 'twStockButton', suggestions: 'suggestionsTW', output: 'outputSymbolTW', profile: 'companyProfileContainerTW', price: 'PriceContainerTW', report: 'section-container-TW', placeholder: '例如 2330、2454', pattern: '[0-9]*', fetchStock: 'fetchTWStock', loadSection: 'loadSectionTW' },
    EU: { section: 'eu-info-section', title: 'European Equities', subtitle: '歐洲股票報價、財報與法說會研究工作區', input: 'euStockSymbol', button: 'euStockButton', suggestions: 'suggestionsEU', output: 'outputSymbolEU', profile: 'companyProfileContainerEU', price: 'PriceContainerEU', report: 'section-container-EU', placeholder: '例如 SAP.DE、ASML.AS', pattern: '[A-Za-z0-9.\\-]*', fetchStock: 'fetchEUStock', loadSection: 'loadSectionEU' },
    KR: { section: 'kr-info-section', title: 'Korea Equities', subtitle: '韓股報價、財報與法說會研究工作區', input: 'krStockSymbol', button: 'krStockButton', suggestions: 'suggestionsKR', output: 'outputSymbolKR', profile: 'companyProfileContainerKR', price: 'PriceContainerKR', report: 'section-container-KR', placeholder: '例如 005930.KS', pattern: '[A-Za-z0-9.\\-]*', fetchStock: 'fetchKRStock', loadSection: 'loadSectionKR' },
    HK: { section: 'hk-info-section', title: 'Hong Kong Equities', subtitle: '港股報價、財報與法說會研究工作區', input: 'hkStockSymbol', button: 'hkStockButton', suggestions: 'suggestionsHK', output: 'outputSymbolHK', profile: 'companyProfileContainerHK', price: 'PriceContainerHK', report: 'section-container-HK', placeholder: '例如 00700、09988', pattern: '[0-9]{1,5}', fetchStock: 'fetchHKStock', loadSection: 'loadSectionHK' },
    CN: { section: 'cn-info-section', title: 'China Equities', subtitle: '中國 A 股報價、財報與法說會研究工作區', input: 'cnStockSymbol', button: 'cnStockButton', suggestions: 'suggestionsCN', output: 'outputSymbolCN', profile: 'companyProfileContainerCN', price: 'PriceContainerCN', report: 'section-container-CN', placeholder: '例如 600519、000001', pattern: '[0-9]{6}', fetchStock: 'fetchCNStock', loadSection: 'loadSectionCN' }
};

function regionalWorkspaceMarkup(region, config) {
    const reportCards = [
        ['income-statement', '▤', '損益表', 'Income Statement'],
        ['balance-sheet', '▥', '資產負債表', 'Balance Sheet'],
        ['cashflow-statement', '⌁', '現金流量表', 'Cash Flow'],
        ['earnings-call-transcript', '◉', '法說會逐字稿', 'Earnings Transcript'],
        ['earnings-call-calendar', '▦', '財報與法說會行事曆', 'Earnings & Call Calendar'],
        ['dividend-calendar', '◆', '股利行事曆', 'Dividend Calendar']
    ].map(([id, icon, title, english]) => `
        <a class="market-report-link" href="#" data-report="${id}" onclick="loadRegionalSection(event, '${region}', '${id}')">
            <span>${icon}</span><div><strong>${title}</strong><small>${english}</small></div><b>→</b>
        </a>`).join('');

    return `
        <header class="market-workspace-header">
            <div><span class="market-eyebrow">POSEIDON GLOBAL MARKET INTELLIGENCE</span><h2>${config.title}</h2><p>${config.subtitle}</p></div>
            <button class="market-workspace-close" type="button" aria-label="Close stock workspace" onclick="toggleSection(event, '#${config.section}')">×</button>
        </header>
        <section class="market-search-panel" aria-label="${config.title} search">
            <label for="${config.input}">股票代碼或公司名稱</label>
            <div class="market-search-row"><div class="market-search-field"><span aria-hidden="true">⌕</span>
                <input type="text" id="${config.input}" placeholder="${config.placeholder}" pattern="${config.pattern}" autocomplete="off">
                <div id="${config.suggestions}" class="suggestions-list"></div>
            </div><button id="${config.button}" class="market-search-button" type="button" onclick="runRegionalStockSearch('${region}')"><span>查詢股票</span><span aria-hidden="true">→</span></button></div>
            <p id="${config.output}" class="market-query-status" data-last-symbol="">尚未選擇股票</p>
        </section>
        <div class="market-summary-grid">
            <div id="${config.profile}" class="market-summary-card market-company-card"><div class="market-card-placeholder"><span>🏢</span><div><strong>公司資訊</strong><small>搜尋股票後顯示公司概況</small></div></div></div>
            <div id="${config.price}" class="market-summary-card market-price-card"><div class="market-card-placeholder"><span>📈</span><div><strong>市場快照</strong><small>搜尋股票後顯示即時報價</small></div></div></div>
        </div>
        <section class="market-report-nav"><div class="market-section-heading"><div><span class="market-eyebrow">RESEARCH MODULES</span><h3>選擇研究報表</h3></div><p>點選後自動載入最新可用資料</p></div><div class="info-content">${reportCards}</div></section>
        <div id="${config.report}" class="section-container market-report-output"><div class="market-report-empty"><span>◫</span><strong>選擇上方研究報表</strong><small>報表、圖表與詳細數據會顯示在這裡</small></div></div>`;
}

function upgradeRegionalStockWorkspaces() {
    Object.entries(REGIONAL_MARKET_WORKSPACES).forEach(([region, config]) => {
        const section = document.getElementById(config.section);
        if (!section || section.dataset.workspaceReady === 'true') return;
        section.classList.add('stock-market-workspace', 'global-stock-workspace');
        section.innerHTML = regionalWorkspaceMarkup(region, config);
        section.dataset.workspaceReady = 'true';
        const input = document.getElementById(config.input);
        const suggestionLoaders = {
            JP: fetchStockSuggestionsJP, TW: fetchStockSuggestionsTW,
            EU: fetchStockSuggestionsEU, KR: fetchStockSuggestionsKR,
            HK: fetchStockSuggestionsHK, CN: fetchStockSuggestionsCN
        };
        if (input && typeof suggestionLoaders[region] === 'function') {
            input.addEventListener('input', debounce(async function () {
                const query = this.value.trim().toUpperCase();
                const suggestions = document.getElementById(config.suggestions);
                if (!query) { clearSuggestions(suggestions); return; }
                showLoadingSuggestions(suggestions);
                const symbols = await suggestionLoaders[region](query);
                if (this.value.trim().toUpperCase() === query) {
                    displaySuggestions(symbols, suggestions, config.input);
                }
            }, 150));
        }
    });
}

async function runRegionalStockSearch(region) {
    const config = REGIONAL_MARKET_WORKSPACES[region];
    const fetcher = config && window[config.fetchStock];
    if (typeof fetcher !== 'function') return null;
    const symbol = await fetcher();
    if (typeof clearSuggestions === 'function') clearSuggestions();
    return symbol;
}

function loadRegionalSection(event, region, sectionId) {
    if (event) event.preventDefault();
    const config = REGIONAL_MARKET_WORKSPACES[region];
    const loader = config && window[config.loadSection];
    if (typeof loader !== 'function') return;
    loader(sectionId);
    if (sectionId === 'earnings-call-calendar' || sectionId === 'dividend-calendar') {
        const report = document.getElementById(config.report);
        if (report) report.innerHTML = marketCalendarPanelMarkup(
            region, sectionId === 'dividend-calendar' ? 'dividends' : 'events'
        );
    }
    document.querySelectorAll(`#${config.section} .market-report-link`).forEach(link => {
        link.classList.toggle('active', link.dataset.report === sectionId);
    });
    const report = document.getElementById(config.report);
    if (report) report.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    window.requestAnimationFrame(() => autoLoadRegionalReport(region, sectionId));
}

function autoLoadRegionalReport(region, sectionId) {
    const config = REGIONAL_MARKET_WORKSPACES[region];
    const rawSymbol = config ? document.getElementById(config.input)?.value.trim() : '';
    if (!rawSymbol) {
        const report = config && document.getElementById(config.report);
        const content = report?.querySelector('.content');
        if (content) content.insertAdjacentHTML('afterbegin', '<div class="market-inline-notice">請先在上方搜尋並選擇股票，再查看研究報表。</div>');
        return;
    }
    if (sectionId === 'earnings-call-calendar' || sectionId === 'dividend-calendar') {
        loadCompanyCalendar(region, sectionId === 'dividend-calendar' ? 'dividends' : 'events');
        return;
    }
    const prefix = region;
    const functions = {
        'income-statement': `fetch${prefix}IncomeStatement`,
        'balance-sheet': `fetch${prefix}BalanceSheet`,
        'cashflow-statement': `fetch${prefix}Cashflow`,
        'earnings-call-transcript': `fetch${prefix}EarningsCallTranscript`,
        'earnings-call-calendar': `fetch${prefix}EarningsCallCalendar`
    };
    const fn = window[functions[sectionId]];
    if (typeof fn === 'function') fn();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', upgradeRegionalStockWorkspaces);
} else {
    upgradeRegionalStockWorkspaces();
}

function loadSectionJP(sectionId) {
    const sections = {
        'income-statement': `
            <div class="section" id="income-statement-JP">
                <h2>Income Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodJP">Select Period:</label>
                    <select id="periodJP">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    <label for="yearRangeJP">Select Year Range:</label>
                    <select id="yearRangeJP" onchange="fetchJPIncomeStatement()">
<!--                        <option value="3">Last 3 Years</option>-->
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchJPIncomeStatement()">Load Statement</button>
                    <div id="incomeStatementContainerJP"></div>
                </div>
            </div>`,
        'balance-sheet': `
        <div class="section" id="balance-sheet">
            <h2>Balance Sheet Statements</h2>
            <div class="content scroll-container-x">
                <label for="periodJP_2">Select Period:</label>
                <select id="periodJP_2">
                    <option value="quarter" selected>Quarter</option>
                    <option value="annual">Annual</option>
                </select>
                
                <!-- 添加年份範圍選單 -->
                <label for="yearRangeJP_2">Select Year Range:</label>
                <select id="yearRangeJP_2" onchange="fetchJPBalanceSheet()">
                    <option value="5">Last 5 Years</option>
                    <option value="10">Last 10 Years</option>
                    <option value="all">All Years</option>
                </select>
                    
    
                <button onclick="fetchJPBalanceSheet()">Load Statement</button>
                <div id="balanceSheetContainerJP"></div>
            </div>
        </div>`,
        'cashflow-statement': `
            <div class="section" id="cashflow-statement-JP">
                <h2>Cashflow Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodJP_3">Select Period:</label>
                    <select id="periodJP_3">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeJP_3">Select Year Range:</label>
                    <select id="yearRangeJP_3" onchange="fetchJPCashflow()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchJPCashflow()">Load Statement</button>
                    <div id="cashflowContainerJP"></div>
                </div>
            </div>`,
        'earnings-call-transcript': `
            <div class="section" id="earnings-call-transcript-JP">
                <h2>Earnings Call Transcript</h2>
                <div class="content">
                    <input type="number" id="yearInputJP" placeholder="Enter Year">
                    <input type="number" id="quarterInputJP" placeholder="Enter Quarter">
                    <button onclick="fetchJPEarningsCallTranscript()">Load Transcript</button>
                    <div class="scroll-container-y scroll-container-x" id="earningsCallTranscriptContainerJP">
                        <!-- Transcription content will be displayed here -->
                    </div>
                </div>
            </div>`,
        'earnings-call-calendar': `
            <div class="section" id="earnings-call-calendar-JP">
                <h2>Earnings Call Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDateJP" placeholder="From Date">
                    <input type="date" id="toDateJP" placeholder="To Date">
                    <button onclick="fetchJPEarningsCallCalendar()">Load Calendar</button>
                    
                      <div id="earningsCallCalendarContainerJP"></div>
                    
                </div>
            </div>`,
        'historical-earnings': `
            <div class="section" id="historical-earnings-JP">
                <h2>Historical and Future Earnings</h2>
                <div class="content">
                    <input type="date" id="fromDateJP_1" placeholder="From Date">
                    <input type="date" id="toDateJP_1" placeholder="To Date">
                    <button onclick="fetchJPHistoricalEarnings()">Load Calendar</button>
                    <div class="scroll-container" id="historicalEarningsContainerJP">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'dividend-calendar': `
            <div class="section" id="dividend-calendar-JP">
                <h2>Dividend Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDate_2-JP" placeholder="From Date">
                    <input type="date" id="toDate_2-JP" placeholder="To Date">
                    <button onclick="fetchJPStockDividendCalendar()">Load Calendar</button>
                    <div class="scroll-container" id="stockDividendCalendarContainerJP">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'insider-trades': `
            <div class="section" id="insider-trades-JP">
                <h2>Insider Trades</h2>
                <div class="content">
                    <button onclick="fetchJPInsiderTrades()">Load Table</button>
                    <div class="scroll-container-x" id="insiderTradesContainerJP">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`
    };

    const sectionContainer = document.getElementById('section-container-JP');
    sectionContainer.innerHTML = sections[sectionId] || '<p>Section not found</p>';
}

function loadSectionTW(sectionId) {
    const sections = {
        'income-statement': `
            <div class="section" id="income-statement-TW">
                <h2>Income Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodTW">Select Period:</label>
                    <select id="periodTW">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <label for="yearRangeTW">Select Year Range:</label>
                    <select id="yearRangeTW" onchange="fetchTWIncomeStatement()">
<!--                        <option value="3">Last 3 Years</option>-->
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchTWIncomeStatement()">Load Statement</button>
                    <div id="incomeStatementContainerTW"></div>
                </div>
            </div>`,
        'balance-sheet': `
            <div class="section" id="balance-sheet-TW">
                <h2>Balance Sheet Statements</h2>
                <div class="content scroll-container-x">
                    <label for="periodTW_2">Select Period:</label>
                    <select id="periodTW_2">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeTW_2">Select Year Range:</label>
                    <select id="yearRangeTW_2" onchange="fetchTWBalanceSheet()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchTWBalanceSheet()">Load Statement</button>
                    <div id="balanceSheetContainerTW"></div>
                </div>
            </div>`,
        'cashflow-statement': `
            <div class="section" id="cashflow-statement-TW">
                <h2>Cashflow Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodTW_3">Select Period:</label>
                    <select id="periodTW_3">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeTW_3">Select Year Range:</label>
                    <select id="yearRangeTW_3" onchange="fetchTWCashflow()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchTWCashflow()">Load Statement</button>
                    <div id="cashflowContainerTW"></div>
                </div>
            </div>`,
        'earnings-call-transcript': `
            <div class="section" id="earnings-call-transcript-TW">
                <h2>Earnings Call Transcript</h2>
                <div class="content">
                    <input type="number" id="yearInputTW" placeholder="Enter Year">
                    <input type="number" id="quarterInputTW" placeholder="Enter Quarter">
                    <button onclick="fetchTWEarningsCallTranscript()">Load Transcript</button>
                    <div class="scroll-container-y scroll-container-x" id="earningsCallTranscriptContainerTW">
                        <!-- Transcription content will be displayed here -->
                    </div>
                </div>
            </div>`,
        'earnings-call-calendar': `
            <div class="section" id="earnings-call-calendar-TW">
                <h2>Earnings Call Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDateTW" placeholder="From Date">
                    <input type="date" id="toDateTW" placeholder="To Date">
                    <button onclick="fetchTWEarningsCallCalendar()">Load Calendar</button>
                    
                        <div id="earningsCallCalendarContainerTW"></div>
                    
                </div>
            </div>`
    };

    const sectionContainer = document.getElementById('section-container-TW');
    sectionContainer.innerHTML = sections[sectionId] || '<p>Section not found</p>';
}

function loadSectionEU(sectionId) {
    const sectionsEU = {
        'income-statement': `
            <div class="section" id="income-statement-eu">
                <h2>Income Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodEU">Select Period:</label>
                    <select id="periodEU">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <label for="yearRangeEU">Select Year Range:</label>
                    <select id="yearRangeEU" onchange="fetchEUIncomeStatement()">
<!--                        <option value="3">Last 3 Years</option>-->
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchEUIncomeStatement()">Load Statement</button>
                    <div id="incomeStatementContainerEU"></div>
                </div>
            </div>`,
        'balance-sheet': `
            <div class="section" id="balance-sheet-eu">
                <h2>Balance Sheet Statements</h2>
                <div class="content scroll-container-x">
                    <label for="period_2EU">Select Period:</label>
                    <select id="period_2EU">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeEU_2">Select Year Range:</label>
                    <select id="yearRangeEU_2" onchange="fetchEUBalanceSheet()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchEUBalanceSheet()">Load Statement</button>
                    <div id="balanceSheetContainerEU"></div>
                </div>
            </div>`,
        'cashflow-statement': `
            <div class="section" id="cashflow-statement-eu">
                <h2>Cashflow Statement</h2>
                <div class="content scroll-container-x">
                    <label for="period_3EU">Select Period:</label>
                    <select id="period_3EU">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeEU_3">Select Year Range:</label>
                    <select id="yearRangeEU_3" onchange="fetchEUCashflow()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchEUCashflow()">Load Statement</button>
                    <div id="cashflowContainerEU"></div>
                </div>
            </div>`,
        'earnings-call-transcript': `
            <div class="section" id="earnings-call-transcript-eu">
                <h2>Earnings Call Transcript</h2>
                <div class="content">
                    <input type="number" id="yearInputEU" placeholder="Enter Year">
                    <input type="number" id="quarterInputEU" placeholder="Enter Quarter">
                    <button onclick="fetchEUEarningsCallTranscript()">Load Transcript</button>
                    <div class="scroll-container-y scroll-container-x" id="earningsCallTranscriptContainerEU">
                        <!-- Transcription content will be displayed here -->
                    </div>
                </div>
            </div>`,
        'earnings-call-calendar': `
            <div class="section" id="earnings-call-calendar-eu">
                <h2>Earnings Call Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDateEU" placeholder="From Date">
                    <input type="date" id="toDateEU" placeholder="To Date">
                    <button onclick="fetchEUEarningsCallCalendar()">Load Calendar</button>
                    
                        <div id="earningsCallCalendarContainerEU"></div>
                    
                </div>
            </div>`,
        'historical-earnings': `
            <div class="section" id="historical-earnings-eu">
                <h2>Historical and Future Earnings</h2>
                <div class="content">
                    <input type="date" id="fromDate_1EU" placeholder="From Date">
                    <input type="date" id="toDate_1EU" placeholder="To Date">
                    <button onclick="fetchEUHistoricalEarnings()">Load Calendar</button>
                    <div  id="historicalEarningsContainerEU">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'dividend-calendar': `
            <div class="section" id="dividend-calendar-eu">
                <h2>Dividend Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDate_2EU" placeholder="From Date">
                    <input type="date" id="toDate_2EU" placeholder="To Date">
                    <button onclick="fetchEUDividendCalendar()">Load Calendar</button>
                    <div class="scroll-container" id="stockDividendCalendarContainerEU">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'insider-trades': `
            <div class="section" id="insider-trades-eu">
                <h2>Insider Trades</h2>
                <div class="content">
                    <button onclick="fetchEUInsiderTrades()">Load Table</button>
                    <div class="scroll-container-x" id="insiderTradesContainerEU">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`
    };

    const sectionContainerEU = document.getElementById('section-container-EU');
    sectionContainerEU.innerHTML = sectionsEU[sectionId] || '<p>Section not found</p>';
}

function loadSectionKR(sectionId)   {
    const sectionsKR = {
        'income-statement': `
            <div class="section" id="income-statement-kr">
                <h2>Income Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodKR">Select Period:</label>
                    <select id="periodKR">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <label for="yearRangeKR">Select Year Range:</label>
                    <select id="yearRangeKR" onchange="fetchKRIncomeStatement()">
<!--                        <option value="3">Last 3 Years</option>-->
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchKRIncomeStatement()">Load Statement</button>
                    <div id="incomeStatementContainerKR"></div>
                </div>
            </div>`,
        'balance-sheet': `
            <div class="section" id="balance-sheet-kr">
                <h2>Balance Sheet Statements</h2>
                <div class="content scroll-container-x">
                    <label for="period_2KR">Select Period:</label>
                    <select id="period_2KR">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeKR_2">Select Year Range:</label>
                    <select id="yearRangeKR_2" onchange="fetchKRBalanceSheet()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchKRBalanceSheet()">Load Statement</button>
                    <div id="balanceSheetContainerKR"></div>
                </div>
            </div>`,
        'cashflow-statement': `
            <div class="section" id="cashflow-statement-kr">
                <h2>Cashflow Statement</h2>
                <div class="content scroll-container-x">
                    <label for="period_3KR">Select Period:</label>
                    <select id="period_3KR">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeKR_3">Select Year Range:</label>
                    <select id="yearRangeKR_3" onchange="fetchKRCashflow()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchKRCashflow()">Load Statement</button>
                    <div id="cashflowContainerKR"></div>
                </div>
            </div>`,
        'earnings-call-transcript': `
            <div class="section" id="earnings-call-transcript-kr">
                <h2>Earnings Call Transcript</h2>
                <div class="content">
                    <input type="number" id="yearInputKR" placeholder="Enter Year">
                    <input type="number" id="quarterInputKR" placeholder="Enter Quarter">
                    <button onclick="fetchKREarningsCallTranscript()">Load Transcript</button>
                    <div class="scroll-container-y scroll-container-x" id="earningsCallTranscriptContainerKR">
                        <!-- Transcription content will be displayed here -->
                    </div>
                </div>
            </div>`,
        'earnings-call-calendar': `
            <div class="section" id="earnings-call-calendar-kr">
                <h2>Earnings Call Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDateKR" placeholder="From Date">
                    <input type="date" id="toDateKR" placeholder="To Date">
                    <button onclick="fetchKREarningsCallCalendar()">Load Calendar</button>
                    
                        <div id="earningsCallCalendarContainerKR"></div>
                    
                </div>
            </div>`,
        'historical-earnings': `
            <div class="section" id="historical-earnings-kr">
                <h2>Historical and Future Earnings</h2>
                <div class="content">
                    <input type="date" id="fromDate_1KR" placeholder="From Date">
                    <input type="date" id="toDate_1KR" placeholder="To Date">
                    <button onclick="fetchKRHistoricalEarnings()">Load Calendar</button>
                    <div class="scroll-container" id="historicalEarningsContainerKR">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'dividend-calendar': `
            <div class="section" id="dividend-calendar-kr">
                <h2>Dividend Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDate_2KR" placeholder="From Date">
                    <input type="date" id="toDate_2KR" placeholder="To Date">
                    <button onclick="fetchKRDividendCalendar()">Load Calendar</button>
                    <div class="scroll-container" id="stockDividendCalendarContainerKR">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'insider-trades': `
            <div class="section" id="insider-trades-kr">
                <h2>Insider Trades</h2>
                <div class="content">
                    <button onclick="fetchKRInsiderTrades()">Load Table</button>
                    <div class="scroll-container-x" id="insiderTradesContainerKR">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`
    };

    const sectionContainerKR = document.getElementById('section-container-KR');
    sectionContainerKR.innerHTML = sectionsKR[sectionId] || '<p>Section not found</p>';
}

function loadSectionHK(sectionId) {
    const sectionsHK = {
        'income-statement': `
            <div class="section" id="income-statement-hk">
                <h2>Income Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodHK">Select Period:</label>
                    <select id="periodHK">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <label for="yearRangeHK">Select Year Range:</label>
                    <select id="yearRangeHK" onchange="fetchHKIncomeStatement()">
<!--                        <option value="3">Last 3 Years</option>-->
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchHKIncomeStatement()">Load Statement</button>
                    <div id="incomeStatementContainerHK"></div>
                </div>
            </div>`,
        'balance-sheet': `
            <div class="section" id="balance-sheet-hk">
                <h2>Balance Sheet Statements</h2>
                <div class="content scroll-container-x">
                    <label for="period_2HK">Select Period:</label>
                    <select id="period_2HK">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeHK_2">Select Year Range:</label>
                    <select id="yearRangeHK_2" onchange="fetchHKBalanceSheet()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchHKBalanceSheet()">Load Statement</button>
                    <div id="balanceSheetContainerHK"></div>
                </div>
            </div>`,
        'cashflow-statement': `
            <div class="section" id="cashflow-statement-hk">
                <h2>Cashflow Statement</h2>
                <div class="content scroll-container-x">
                    <label for="period_3HK">Select Period:</label>
                    <select id="period_3HK">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeHK_3">Select Year Range:</label>
                    <select id="yearRangeHK_3" onchange="fetchHKCashflow()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchHKCashflow()">Load Statement</button>
                    <div id="cashflowContainerHK"></div>
                </div>
            </div>`,
        'earnings-call-transcript': `
            <div class="section" id="earnings-call-transcript-hk">
                <h2>Earnings Call Transcript</h2>
                <div class="content">
                    <input type="number" id="yearInputHK" placeholder="Enter Year">
                    <input type="number" id="quarterInputHK" placeholder="Enter Quarter">
                    <button onclick="fetchHKEarningsCallTranscript()">Load Transcript</button>
                    <div class="scroll-container-y scroll-container-x" id="earningsCallTranscriptContainerHK">
                        <!-- Transcription content will be displayed here -->
                    </div>
                </div>
            </div>`,
        'earnings-call-calendar': `
            <div class="section" id="earnings-call-calendar-hk">
                <h2>Earnings Call Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDateHK" placeholder="From Date">
                    <input type="date" id="toDateHK" placeholder="To Date">
                    <button onclick="fetchHKEarningsCallCalendar()">Load Calendar</button>
                    
                        <div id="earningsCallCalendarContainerHK"></div>
                    
                </div>
            </div>`,
        'historical-earnings': `
            <div class="section" id="historical-earnings-hk">
                <h2>Historical and Future Earnings</h2>
                <div class="content">
                    <input type="date" id="fromDate_1HK" placeholder="From Date">
                    <input type="date" id="toDate_1HK" placeholder="To Date">
                    <button onclick="fetchHKHistoricalEarnings()">Load Calendar</button>
                    <div class="scroll-container" id="historicalEarningsContainerHK">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'dividend-calendar': `
            <div class="section" id="dividend-calendar-hk">
                <h2>Dividend Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDate_2HK" placeholder="From Date">
                    <input type="date" id="toDate_2HK" placeholder="To Date">
                    <button onclick="fetchHKDividendCalendar()">Load Calendar</button>
                    <div class="scroll-container" id="stockDividendCalendarContainerHK">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'insider-trades': `
            <div class="section" id="insider-trades-hk">
                <h2>Insider Trades</h2>
                <div class="content">
                    <button onclick="fetchHKInsiderTrades()">Load Table</button>
                    <div class="scroll-container-x" id="insiderTradesContainerHK">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`
    };

    const sectionContainerHK = document.getElementById('section-container-HK');
    sectionContainerHK.innerHTML = sectionsHK[sectionId] || '<p>Section not found</p>';
}

function loadSectionCN(sectionId) {
    const sectionsCN = {
        'income-statement': `
            <div class="section" id="income-statement-cn">
                <h2>Income Statement</h2>
                <div class="content scroll-container-x">
                    <label for="periodCN">Select Period:</label>
                    <select id="periodCN">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <label for="yearRangeCN">Select Year Range:</label>             
                    <select id="yearRangeCN" onchange="fetchCNIncomeStatement()">
<!--                        <option value="3">Last 3 Years</option>-->
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    <button onclick="fetchCNIncomeStatement()">Load Statement</button>
                    <div id="incomeStatementContainerCN"></div>
                </div>
            </div>`,
        'balance-sheet': `
            <div class="section" id="balance-sheet-cn">
                <h2>Balance Sheet Statements</h2>
                <div class="content scroll-container-x">
                    <label for="period_2CN">Select Period:</label>
                    <select id="period_2CN">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeCN_2">Select Year Range:</label>
                    <select id="yearRangeCN_2" onchange="fetchCNBalanceSheet()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchCNBalanceSheet()">Load Statement</button>
                    <div id="balanceSheetContainerCN"></div>
                </div>
            </div>`,
        'cashflow-statement': `
            <div class="section" id="cashflow-statement-cn">
                <h2>Cashflow Statement</h2>
                <div class="content scroll-container-x">
                    <label for="period_3CN">Select Period:</label>
                    <select id="period_3CN">
                        <option value="quarter" selected>Quarter</option>
                        <option value="annual">Annual</option>
                    </select>
                    
                    <!-- 添加年份範圍選單 -->
                    <label for="yearRangeCN_3">Select Year Range:</label>
                    <select id="yearRangeCN_3" onchange="fetchCNCashflow()">
                        <option value="5">Last 5 Years</option>
                        <option value="10">Last 10 Years</option>
                        <option value="all">All Years</option>
                    </select>
                    
                    <button onclick="fetchCNCashflow()">Load Statement</button>
                    <div id="cashflowContainerCN"></div>
                </div>
            </div>`,
        'earnings-call-transcript': `
            <div class="section" id="earnings-call-transcript-cn">
                <h2>Earnings Call Transcript</h2>
                <div class="content">
                    <input type="number" id="yearInputCN" placeholder="Enter Year">
                    <input type="number" id="quarterInputCN" placeholder="Enter Quarter">
                    <button onclick="fetchCNEarningsCallTranscript()">Load Transcript</button>
                    <div class="scroll-container-y scroll-container-x" id="earningsCallTranscriptContainerCN">
                        <!-- Transcription content will be displayed here -->
                    </div>
                </div>
            </div>`,
        'earnings-call-calendar': `
            <div class="section" id="earnings-call-calendar-cn">
                <h2>Earnings Call Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDateCN" placeholder="From Date">
                    <input type="date" id="toDateCN" placeholder="To Date">
                    <button onclick="fetchCNEarningsCallCalendar()">Load Calendar</button>
                    
                        <div id="earningsCallCalendarContainerCN"></div>
                    
                </div>
            </div>`,
        'historical-earnings': `
            <div class="section" id="historical-earnings-cn">
                <h2>Historical and Future Earnings</h2>
                <div class="content">
                    <input type="date" id="fromDate_1CN" placeholder="From Date">
                    <input type="date" id="toDate_1CN" placeholder="To Date">
                    <button onclick="fetchCNHistoricalEarnings()">Load Calendar</button>
                    <div class="scroll-container" id="historicalEarningsContainerCN">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'dividend-calendar': `
            <div class="section" id="dividend-calendar-cn">
                <h2>Dividend Calendar</h2>
                <div class="content">
                    <input type="date" id="fromDate_2CN" placeholder="From Date">
                    <input type="date" id="toDate_2CN" placeholder="To Date">
                    <button onclick="fetchCNDividendCalendar()">Load Calendar</button>
                    <div class="scroll-container" id="stockDividendCalendarContainerCN">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`,
        'insider-trades': `
            <div class="section" id="insider-trades-cn">
                <h2>Insider Trades</h2>
                <div class="content">
                    <button onclick="fetchCNInsiderTrades()">Load Table</button>
                    <div class="scroll-container-x" id="insiderTradesContainerCN">
                        <!-- Data table will be displayed here -->
                    </div>
                </div>
            </div>`
    };

    const sectionContainerCN = document.getElementById('section-container-CN');
    sectionContainerCN.innerHTML = sectionsCN[sectionId] || '<p>Section not found</p>';
}

function loadAIBoxSection(sectionId) {
    const sections = {
        'audio-transcription': `
        <div class="section" id="audio-transcription">
            <h2>Audio Transcription</h2>
            <div class="content">
                <p id="queueStatus">Current files in queue: <span id="queueLength">0</span></p>
    
                <!-- 操作區塊 1: 上傳與轉錄 -->
                <div class="control-group" style="padding-bottom: 15px; margin-bottom: 15px; border-bottom: 1px solid #444;">
                    <div class="inline-container">
                        <input type="file" id="audioFile" accept="audio/*">
                        <button onclick="uploadToFTP()">Upload Audio File</button>
                    </div>
                    <div class="inline-container" style="margin-top: 10px;">
                        <select id="ftpFileSelect" style="flex-grow: 1;">
                            <option value="" disabled selected>Select a file to transcribe</option>
                        </select>
                        <button onclick="transcribeFromFTP()">Transcribe</button>
                    </div>
                </div>
    
                <!-- 操作區塊 2: 下載 (常駐顯示) -->
                <div class="download-container" id="downloadControls">
                    <h4>Download Existing Files</h4>
                    <div class="inline-container">
                        <select id="textFileSelect" style="flex-grow: 1;">
                            <option value="" disabled selected>Select a transcript (.txt)</option>
                        </select>
                        <button onclick="downloadTextFile()">Download TXT</button>
                    </div>
                    <div class="inline-container" style="margin-top: 10px;">
                        <select id="pdfFileSelect" style="flex-grow: 1;">
                            <option value="" disabled selected>Select a report (.pdf)</option>
                        </select>
                        <button onclick="downloadPdfFile()">Download PDF</button>
                    </div>
                </div>
    
                <!-- 進度條與結果顯示區 (保持不變) -->
                <div id="upload-progress-container" style="display: none;">
                    <div id="upload-progress-bar"></div>
                </div>
                <p id="upload-progress-text" style="text-align: center; margin-top: 10px; display: none;">Uploading file...</p>
                <div id="transcription-progress-container" style="display: none; text-align: center;">
                    <div>
                        <div class="loader">
                          <div></div>
                          <div></div>
                          <div></div>
                        </div>
                        <p id="transcription-status">Transcribing...</p>
                    </div>
                </div>
                <div class="scroll-container" id="transcriptionResult">
                    <!-- Transcription results will be displayed here -->
                </div>
                <div id="buttonContainer" style="display: none; gap: 10px; margin-top: 10px;">
                    <button id="copyBtn" onclick="copyToClipboard()">Copy</button>
                    <button id="readMoreBtn" onclick="toggleReadMore()">Read More</button>
                    <button id="readLessBtn" class="hidden" onclick="toggleReadMore()">Read Less</button>
                </div>
                <div id="alert-box" style="display: none;" class="alert">
                    <span id="alert-message"></span>
                    <span class="closebtn" onclick="this.parentElement.style.display='none';">&times;</span>
                </div>
            </div>
        </div>`,
        'chat-gpt': `
            <div class="section" id="chat-gpt-section">
                <h2>Chat GPT</h2>
                <div class="chat-container">
                    <div id="chat-box" class="chat-box">
                        <!-- 聊天訊息將顯示在這裡 -->
                    </div>
                    <div class="chat-input-container">
                        <textarea id="chat-input" rows="2" placeholder="Type your message here..."></textarea>
                        <button id="send-btn" onclick="sendMessage()">Send</button>
                    </div>
                    <div class="file-upload-container">
                        <input type="file" id="file-input" accept="application/pdf">
                        <button onclick="uploadPDF()">Upload PDF</button>
                    </div>
                </div>
            </div>`
    };

    const sectionContainer = document.getElementById('aiBoxSectionContainer');
    sectionContainer.innerHTML = sections[sectionId] || '<p>Section not found</p>';
    if (sectionId === 'audio-transcription') {
        fetchFileList();
        fetchTextFileList();
        fetchPdfFileList();
        updateQueueLength();
        setInterval(updateQueueLength, 5000); // 每5秒更新一次排程長度
    }
}

let currentSectionId = null; // 用於記錄當前顯示的 sectionId

function formatInput(input) {
    // 允許英文字母 (A-Z, a-z)、數字 (0-9) 和 "."，但 "." 不能是第一個字元且不能重複
    input.value = input.value
        .toUpperCase() // 自動轉換為大寫
        .replace(/[^A-Z0-9.]/g, '') // 移除非字母、數字和點的字符
        .replace(/^\./, '') // 防止第一個字符為 "."
        .replace(/\.{2,}/g, '.'); // 防止連續輸入多個 "."
}

function loadCompareSection(sectionId) {
    const sections = {
        'compare-tw': `
            <h2>Compare Taiwan Stocks</h2>
            <div class="info-input">
                <label for="stock1-tw">Enter Stock 1 :</label>
                <input type="text" id="stock1-tw" placeholder="e.g., 2330">
                
                <label for="stock2-tw">Enter Stock 2 :</label>
                <input type="text" id="stock2-tw" placeholder="e.g., 2317">
                
                <label for="stock3-tw">Enter Stock 3 :</label>
                <input type="text" id="stock3-tw" placeholder="e.g., 2881">

                <label for="stock4-tw">Enter Stock 4 :</label>
                <input type="text" id="stock4-tw" placeholder="e.g., 1301">

                <label for="stock5-tw">Enter Stock 5 :</label>
                <input type="text" id="stock5-tw" placeholder="e.g., 1101">
            </div>
            
            <!-- 新增切換圖表的功能 -->
            <div class="chart-links">
                <div class="category">
                    <span class="title" onclick="toggleMenu('financials')">Financial Report</span>
                    <div class="submenu" id="financials">
                        <a href="#" onclick="displayChart('stockPrice')">Stock Price</a>
                        <a href="#" onclick="displayChart('eps')">EPS</a>
                        <a href="#" onclick="displayChart('revenue')">Revenue</a>
                        <a href="#" onclick="displayChart('costOfRevenue')">Cost of Revenue</a>
                        <a href="#" onclick="displayChart('operatingExpenses')">Operating Expenses</a>
                        <a href="#" onclick="displayChart('operatingIncome')">Operating Income</a>
                        <a href="#" onclick="displayChart('peRatio')">P/E Ratio</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('profitability')">Profitability</span>
                    <div class="submenu" id="profitability">
                        <a href="#" onclick="displayChart('grossMargin')">Gross Margin</a>
                        <a href="#" onclick="displayChart('operatingMargin')">Operating Margin</a>
                        <a href="#" onclick="displayChart('netProfitMargin')">Net Profit Margin</a>
                        <a href="#" onclick="displayChart('roe')">Return of Equity</a>
                        <a href="#" onclick="displayChart('externalROE')">External ROE</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('growth')">Growth</span>
                    <div class="submenu" id="growth">
                        <a href="#" onclick="displayChart('quarterlyRevenueGrowthRate')">Revenue YoY</a>
                        <a href="#" onclick="displayChart('grossMarginYoY')">Gross Margin YoY</a>
                        <a href="#" onclick="displayChart('operatingMarginYoY')">Operating Margin YoY</a>
                        <a href="#" onclick="displayChart('netProfitYoY')">Net Profit YoY</a>
                    </div>
                </div>
            </div>
            
            <div id="loading" style="display: none; text-align: center;">
                <p>Loading... Please wait.</p>
            </div>

            <div id="comparisonResultContainer-tw">
                <canvas id="grossMarginChart" style="width: 100%; height: 400px;"></canvas>
            </div>
        `,
        'compare-us': `
            <h2>Compare US Stocks</h2>
            <div class="info-input" style="position: relative;">
                <label for="stock1-us">Enter Stock 1 :</label>
                <input type="text" id="stock1-us" placeholder="e.g., AAPL" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock1-us" class="suggestions-container-us"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock2-us">Enter Stock 2 :</label>
                <input type="text" id="stock2-us" placeholder="e.g., TSLA" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock2-us" class="suggestions-container-us"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock3-us">Enter Stock 3 :</label>
                <input type="text" id="stock3-us" placeholder="e.g., MSFT" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock3-us" class="suggestions-container-us"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock4-us">Enter Stock 4 :</label>
                <input type="text" id="stock4-us" placeholder="e.g., AMZN" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock4-us" class="suggestions-container-us"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock5-us">Enter Stock 5 :</label>
                <input type="text" id="stock5-us" placeholder="e.g., NVDA" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock5-us" class="suggestions-container-us"></div>
            </div>


            
            <div class="chart-links">
                <div class="category">
                    <span class="title" onclick="toggleMenu('financials')">Financial Report</span>
                    <div class="submenu" id="financials">
                        <a href="#" onclick="displayChart('stockPrice')">Stock Price</a>
                        <a href="#" onclick="displayChart('eps')">EPS</a>
                        <a href="#" onclick="displayChart('revenue')">Revenue</a>
                        <a href="#" onclick="displayChart('costOfRevenue')">Cost of Revenue</a>
                        <a href="#" onclick="displayChart('operatingExpenses')">Operating Expenses</a>
                        <a href="#" onclick="displayChart('operatingIncome')">Operating Income</a>
                        <a href="#" onclick="displayChart('peRatio')">P/E Ratio</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('profitability')">Profitability</span>
                    <div class="submenu" id="profitability">
                        <a href="#" onclick="displayChart('grossMargin')">Gross Margin</a>
                        <a href="#" onclick="displayChart('operatingMargin')">Operating Margin</a>
                        <a href="#" onclick="displayChart('netProfitMargin')">Net Profit Margin</a>
                        <a href="#" onclick="displayChart('roe')">Return of Equity</a>
                        <a href="#" onclick="displayChart('externalROE')">External ROE</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('growth')">Growth</span>
                    <div class="submenu" id="growth">
                        <a href="#" onclick="displayChart('quarterlyRevenueGrowthRate')">Revenue YoY</a>
                        <a href="#" onclick="displayChart('grossMarginYoY')">Gross Margin YoY</a>
                        <a href="#" onclick="displayChart('operatingMarginYoY')">Operating Margin YoY</a>
                        <a href="#" onclick="displayChart('netProfitYoY')">Net Profit YoY</a>
                    </div>
                </div>
            </div>
            
            <div id="loading" style="display: none; text-align: center;">
                <p>Loading... Please wait.</p>
            </div>
            
            <div id="comparisonResultContainer-tw">
                <canvas id="grossMarginChart" style="width: 100%; height: 400px;"></canvas>
            </div>
        `,
        'compare-eu': `
            <h2>Compare EU Stocks</h2>
          
            <div class="info-input" style="position: relative;">
                <label for="stock1-eu">Enter Stock 1 :</label>
                <input type="text" id="stock1-eu" placeholder="e.g., SAP.DE" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock1-eu" class="suggestions-container-eu"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock2-eu">Enter Stock 2 :</label>
                <input type="text" id="stock2-eu" placeholder="e.g., ADS.DE" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock2-eu" class="suggestions-container-eu"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock3-eu">Enter Stock 3 :</label>
                <input type="text" id="stock3-eu" placeholder="e.g., AIR.PA" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock3-eu" class="suggestions-container-eu"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock4-eu">Enter Stock 4 :</label>
                <input type="text" id="stock4-eu" placeholder="e.g., OR.PA" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock4-eu" class="suggestions-container-eu"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock5-eu">Enter Stock 5 :</label>
                <input type="text" id="stock5-eu" placeholder="e.g., DAI.DE" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock5-eu" class="suggestions-container-eu"></div>
            </div>

            <div class="chart-links">
                <div class="category">
                    <span class="title" onclick="toggleMenu('financials')">Financial Report</span>
                    <div class="submenu" id="financials">
                        <a href="#" onclick="displayChart('stockPrice')">Stock Price</a>
                        <a href="#" onclick="displayChart('eps')">EPS</a>
                        <a href="#" onclick="displayChart('revenue')">Revenue</a>
                        <a href="#" onclick="displayChart('costOfRevenue')">Cost of Revenue</a>
                        <a href="#" onclick="displayChart('operatingExpenses')">Operating Expenses</a>
                        <a href="#" onclick="displayChart('operatingIncome')">Operating Income</a>
                        <a href="#" onclick="displayChart('peRatio')">P/E Ratio</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('profitability')">Profitability</span>
                    <div class="submenu" id="profitability">
                        <a href="#" onclick="displayChart('grossMargin')">Gross Margin</a>
                        <a href="#" onclick="displayChart('operatingMargin')">Operating Margin</a>
                        <a href="#" onclick="displayChart('netProfitMargin')">Net Profit Margin</a>
                        <a href="#" onclick="displayChart('roe')">Return of Equity</a>
                        <a href="#" onclick="displayChart('externalROE')">External ROE</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('growth')">Growth</span>
                    <div class="submenu" id="growth">
                        <a href="#" onclick="displayChart('quarterlyRevenueGrowthRate')">Revenue YoY</a>
                        <a href="#" onclick="displayChart('grossMarginYoY')">Gross Margin YoY</a>
                        <a href="#" onclick="displayChart('operatingMarginYoY')">Operating Margin YoY</a>
                        <a href="#" onclick="displayChart('netProfitYoY')">Net Profit YoY</a>
                    </div>
                </div>
            </div>
        
            <div id="loading" style="display: none; text-align: center;">
                <p>Loading... Please wait.</p>
            </div>
        
            <div id="comparisonResultContainer-tw">
                <canvas id="grossMarginChart" style="width: 100%; height: 400px;"></canvas>
            </div>
        `,
        'compare-multi': `
            <h2>Compare Global Stocks (TW , U.S , EU)</h2>
            <div class="info-input" style="position: relative;">
                <label for="stock1">Stock 1:</label>
                <input type="text" id="stock1" placeholder="e.g., 2330 or AAPL" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock1" class="suggestions-container-multi"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock2">Stock 2:</label>
                <input type="text" id="stock2" placeholder="e.g., 2317 or TSLA" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock2" class="suggestions-container-multi"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock3">Stock 3:</label>
                <input type="text" id="stock3" placeholder="e.g., 2881 or GOOG" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock3" class="suggestions-container-multi"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock4">Stock 4:</label>
                <input type="text" id="stock4" placeholder="e.g., 1301 or MSFT" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock4" class="suggestions-container-multi"></div>
            </div>
            
            <div class="info-input" style="position: relative;">
                <label for="stock5">Stock 5:</label>
                <input type="text" id="stock5" placeholder="e.g., 1101 or AMZN" oninput="this.value = this.value.toUpperCase();">
                <div id="suggestions-stock5" class="suggestions-container-multi"></div>
            </div>
         
            <!-- 新增切換圖表的功能 -->
            <div class="chart-links">
                <div class="category">
                    <span class="title" onclick="toggleMenu('financials')">Financial Report</span>
                    <div class="submenu" id="financials">
                        <a href="#" onclick="displayChart('stockPrice')">Stock Price</a>
                        <a href="#" onclick="displayChart('eps')">EPS</a>
                        <a href="#" onclick="displayChart('revenue')">Revenue</a>
                        <a href="#" onclick="displayChart('costOfRevenue')">Cost of Revenue</a>
                        <a href="#" onclick="displayChart('operatingExpenses')">Operating Expenses</a>
                        <a href="#" onclick="displayChart('operatingIncome')">Operating Income</a>
                        <a href="#" onclick="displayChart('peRatio')">P/E Ratio</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('profitability')">Profitability</span>
                    <div class="submenu" id="profitability">
                        <a href="#" onclick="displayChart('grossMargin')">Gross Margin</a>
                        <a href="#" onclick="displayChart('operatingMargin')">Operating Margin</a>
                        <a href="#" onclick="displayChart('netProfitMargin')">Net Profit Margin</a>
                        <a href="#" onclick="displayChart('roe')">Return of Equity</a>
                        <a href="#" onclick="displayChart('externalROE')">External ROE</a>
                    </div>
                </div>
            
                <div class="category">
                    <span class="title" onclick="toggleMenu('growth')">Growth</span>
                    <div class="submenu" id="growth">
                        <a href="#" onclick="displayChart('quarterlyRevenueGrowthRate')">Revenue YoY</a>
                        <a href="#" onclick="displayChart('grossMarginYoY')">Gross Margin YoY</a>
                        <a href="#" onclick="displayChart('operatingMarginYoY')">Operating Margin YoY</a>
                        <a href="#" onclick="displayChart('netProfitYoY')">Net Profit YoY</a>
                    </div>
                </div>
            </div>
            
            <div id="loading" style="display: none; text-align: center;">
                <p>Loading... Please wait.</p>
            </div>

            <div id="comparisonResultContainer-tw">
                <canvas id="grossMarginChart" style="width: 100%; height: 400px;"></canvas>
            </div>
        `
    };

    const compareDiv = document.getElementById('compare');
    const sectionContainer = document.getElementById('section-container-compare-tw');

    if (!sectionContainer) {
        console.error(`Compare section not found for ID: ${sectionContainerId}`);
        return; // 防止后续操作
    }

    if (sectionContainer) {
        // 如果選擇同一個 section，則關閉
        if (currentSectionId === sectionId) {
            currentSectionId = null; // 清空當前 section
            compareDiv.classList.remove('active');
            setTimeout(() => {
                compareDiv.style.display = 'none';
            }, 500);
            return;
        }

        // 更新當前的 sectionId
        currentSectionId = sectionId;

        // 更新內容
        sectionContainer.innerHTML = sections[sectionId] || '<p>Section not found</p>';

        // 顯示新內容
        compareDiv.style.display = 'block';
        void compareDiv.offsetWidth; // 強制 reflow
        compareDiv.classList.add('active');

        // 顯示 overlay
        const overlay = document.querySelector('.overlay');
        overlay.classList.add('active');
        document.body.classList.add('modal-open');
    } else {
        console.error("Compare section not found");
    }
}

// 清除推薦框
// 監聽全局 Enter 鍵，確保所有推薦框能正確關閉
document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        const activeInput = document.activeElement; // 取得當前輸入框
        if (!activeInput || !activeInput.matches('.info-input input')) return;

        // 查找所有可能的推薦框 (multi, us, eu, tw)
        const suggestionsContainers = activeInput.parentElement.querySelectorAll(
            '.suggestions-container-multi, .suggestions-container-us, .suggestions-container-eu, .suggestions-container-tw'
        );

        // 遍歷並清除所有推薦框
        suggestionsContainers.forEach(suggestionsContainer => {
            clearSuggestionss(suggestionsContainer);
        });
    }
});

// **清除推薦框函數**
function clearSuggestionss(container) {
    if (container) {
        container.innerHTML = ''; // 清空內容
        container.classList.remove('active'); // 移除顯示狀態
        container.style.display = 'none'; // 強制隱藏
    }
}

function toggleMenu(menuId) {
    const submenu = document.getElementById(menuId);
    const category = submenu.parentElement; // 取得 category 元素

    if (category.classList.contains('active')) {
        // 若已展開，則收起
        submenu.style.maxHeight = '0';
        submenu.style.opacity = '0';
        category.classList.remove('active');
    } else {
        // 若尚未展開，則展開
        submenu.style.maxHeight = submenu.scrollHeight + 'px'; // 使用實際內容高度
        submenu.style.opacity = '1';
        category.classList.add('active');
    }
}

function sendMessage() {
    const inputField = document.getElementById('chat-input');
    const chatBox = document.getElementById('chat-box');
    const message = inputField.value.trim();

    if (message !== "") {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message');
        messageDiv.textContent = message;
        chatBox.appendChild(messageDiv);

        inputField.value = ''; // 清除輸入欄位

        // 創建 "Loading..." 提示
        const loadingDiv = document.createElement('div');
        loadingDiv.classList.add('chat-loading');
        loadingDiv.textContent = 'Loading...';
        chatBox.appendChild(loadingDiv);

        // 滾動到最新的聊天內容
        chatBox.scrollTop = chatBox.scrollHeight;

        fetch(`${baseUrl}/chat_llm`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }),
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                // 刪除 "Loading..." 提示
                chatBox.removeChild(loadingDiv);

                // 顯示 AI 回覆
                const responseDiv = document.createElement('div');
                responseDiv.classList.add('chat-response');

                // 解析 Markdown 格式
                responseDiv.innerHTML = parseMarkdown(data.reply || '此功能測試中');
                chatBox.appendChild(responseDiv);
            })
            .catch((error) => {
                console.error('Error fetching LLM response:', error);

                // 刪除 "Loading..." 提示
                chatBox.removeChild(loadingDiv);

                // 顯示錯誤訊息
                const responseDiv = document.createElement('div');
                responseDiv.classList.add('chat-response');
                responseDiv.textContent = '無法處理您的請求';
                chatBox.appendChild(responseDiv);
            });
    }
}

function uploadPDF() {
    const input = document.getElementById('file-input');
    const chatBox = document.getElementById('chat-box');
    const file = input ? input.files[0] : null;

    if (!file) {
        alert('Please select a PDF file to upload.');
        return;
    }

    const formData = new FormData();
    formData.append('file', file);

    // 顯示 "Loading..." 提示
    const loadingDiv = document.createElement('div');
    loadingDiv.classList.add('chat-loading');
    loadingDiv.textContent = 'Processing PDF...';
    chatBox.appendChild(loadingDiv);

    fetch(`${baseUrl}/upload_pdf`, {
        method: 'POST',
        body: formData,
        credentials: 'include', // 確保跨域請求帶上憑證（如果需要）
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            // 刪除 "Loading..." 提示
            chatBox.removeChild(loadingDiv);

            // 顯示 GPT 回應
            const responseDiv = document.createElement('div');
            responseDiv.classList.add('chat-response');

            // 解析 Markdown 格式
            responseDiv.innerHTML = parseMarkdown(data.reply || '無法取得回應');
            chatBox.appendChild(responseDiv);
        })
        .catch((error) => {
            console.error('Error uploading PDF:', error);

            // 刪除 "Loading..." 提示
            chatBox.removeChild(loadingDiv);

            // 顯示錯誤訊息
            const responseDiv = document.createElement('div');
            responseDiv.classList.add('chat-response');
            responseDiv.textContent = '無法處理您的文件';
            chatBox.appendChild(responseDiv);
        });
}

function parseMarkdown(markdown) {
    // 將 Markdown 格式轉換為 HTML
    return markdown
        .replace(/^####\s*(.*$)/gim, '<h4>$1</h4>') // 四級標題
        .replace(/^###\s*(.*$)/gim, '<h3>$1</h3>') // 三級標題
        .replace(/^##\s*(.*$)/gim, '<h2>$1</h2>') // 二級標題
        .replace(/^#\s*(.*$)/gim, '<h1>$1</h1>') // 一級標題
        .replace(/^\*\*\s*(.*$)/gim, '<strong>$1</strong>') // 粗體
        .replace(/^-\s*(.*$)/gim, '<li>$1</li>') // 無序列表
        .replace(/^\d+\.\s*(.*$)/gim, '<li>$1</li>') // 有序列表
        .replace(/\n/g, '<br>'); // 保留換行結構
}

function loadExplore(sectionId) {
    const sections = {
        'market': `
            <div class="section" id="market">
                <h2 id="marketTitle">全球市場熱力圖</h2>
                <p>市場焦點基於各產業前10大公司的漲跌幅平均值計算，點擊區塊可查看完整概念股清單，快速掌握市場趨勢。</p>
                <div class="market-filters">
                    <button class="active" data-market="Global" onclick="updateMarket(this)">Global</button>
                    <button data-market="TW" onclick="updateMarket(this)">TW</button>
                    <button data-market="US" onclick="updateMarket(this)">US</button>
                    <button data-market="JP" onclick="updateMarket(this)">JP</button>
                    <button data-market="EU" onclick="updateMarket(this)">EU</button>
                    
                </div>
                <div class="time-filters">
                    <button class="active" data-timeframe="1m" onclick="updateTimeframe(this)">1月</button>
                    <button data-timeframe="3m" onclick="updateTimeframe(this)">3月</button>
                    <button data-timeframe="ytd" onclick="updateTimeframe(this)">YTD</button>
                    <button data-timeframe="1y" onclick="updateTimeframe(this)">1年</button>
                </div>
                <div class="industry-grid" id="industryGrid"></div>
            </div>`
    };

    const sectionContainer = document.getElementById('marketContainer');
    if (!sectionContainer) {
        console.error('Container not found: #marketContainer');
        return;
    }
    sectionContainer.innerHTML = sections[sectionId] || '<p>Section not found</p>';
}
//////////////////////////市場焦點/////////////////////////////////////////////
let currentTimeframe = "1m"; // 默認時間範圍
let currentMarket = "Global"; // 默認市場
//歐洲
const industryStocksEU = {
    "半導體": ["ASML.AS", "IFX.DE", "STM.PA", "NXPI", "ON"],
    "IC 設計": ["DLG.DE", "ARM.L", "STM.PA", "NXPI", "ON"],
    "電腦及周邊設備": ["0992.HK", "LOGN.SW", "DELL", "HPQ", "AAPL"],
    "網通設備": ["ERIC-B.ST", "NOKIA.HE", "ADV.DE", "INFN", "UI"],
    "記憶體": ["MU", "WDC", "005930.KS", "000660.KS", "6502.T"],
    "載板": ["AUS.VI", "4062.T", "6967.T", "8046.TW", "3037.TW"],
    "太陽能": ["S92.DE", "ENEL.MI", "SEDG", "FSLR", "CSIQ"],
    "鋼鐵": ["MT.AS", "TKA.DE", "VOE.VI", "SSAB-A.ST", "OUT1V.HE"],
    "金融保險": ["INGA.AS", "DBK.DE", "HSBA.L", "SAN.MC", "CSGN.SW"],
    "汽車零組件": ["VOW3.DE", "BMW.DE", "DAI.DE", "RNO.PA", "STLA.MI"],
    "電子零組件": ["AMS.SW", "LOGN.SW", "STM.PA", "NXPI", "ON"],
    "電動車相關": ["VOW3.DE", "BMW.DE", "DAI.DE", "RNO.PA", "STLA.MI"],
    "光學鏡頭": ["ZEISS.DE", "OPT.DE", "KEYS.AS", "COHR.AS", "LITE.AS"],
    "塑料及化工": ["BASF.DE", "COV.DE", "EVK.DE", "ARK.DE", "PPG.AS"],
    "醫療設備": ["SYK.AS", "MDT.AS", "BSX.AS", "FME.DE", "ZBH.AS"],
    "食品飲料": ["NESN.S", "ABI.BR", "DANO.PA", "HEIA.AS", "ULVR.L"],
    "航運物流": ["DPW.DE", "CMA.CA", "KUE.S", "DFDS.CO", "NCLH.AS"],
    "能源相關": ["RDSA.AS", "BP.L", "TOTAL.PA", "REP.MC", "VLO.AS"],
    "電商及零售": ["ZAL.DE", "ASOS.L", "ABF.L", "WMT.AS", "AMZN.AS"],
    "科技服務": ["SAP.DE", "ADBE.AS", "ORCL.AS", "CRM.AS", "IBM.AS"]
};
//日本
const industryStocksJP = {
    "半導體": ["8035.T", "4063.T", "6501.T", "6724.T", "7735.T"],
    "IC 設計": ["6758.T", "6702.T", "6752.T", "6723.T", "6762.T"],
    "電腦及周邊設備": ["6701.T", "6752.T", "6954.T", "7731.T", "7751.T"],
    "網通設備": ["6702.T", "6754.T", "6773.T", "6981.T", "6944.T"],
    "記憶體": ["6502.T", "6503.T", "6701.T", "6724.T", "6758.T"],
    "載板": ["6954.T", "7731.T", "7751.T", "8035.T", "4063.T"],
    "太陽能": ["9501.T", "9502.T", "9503.T", "9513.T", "9511.T"],
    "鋼鐵": ["5401.T", "5406.T", "5405.T", "5411.T", "5413.T"],
    "金融保險": ["8306.T", "8316.T", "8411.T", "8604.T", "8766.T"],
    "汽車零組件": ["7203.T", "7267.T", "7201.T", "7270.T", "7269.T"],
    "電子零組件": ["6758.T", "6702.T", "6752.T", "6723.T", "6762.T"],
    "電動車相關": ["7203.T", "7267.T", "7201.T", "7270.T", "7269.T"],
    "光學鏡頭": ["7731.T", "7751.T", "7741.T", "7747.T", "7701.T"],
    "塑料及化工": ["4005.T", "4205.T", "4188.T", "4045.T", "4118.T"],
    "醫療設備": ["7751.T", "4543.T", "7702.T", "7747.T", "4568.T"],
    "食品飲料": ["2914.T", "2502.T", "2503.T", "2602.T", "2587.T"],
    "航運物流": ["9101.T", "9107.T", "9104.T", "9064.T", "9303.T"],
    "能源相關": ["5020.T", "5009.T", "5019.T", "5021.T", "5122.T"],
    "電商及零售": ["9983.T", "3092.T", "3086.T", "3038.T", "7518.T"],
    "科技服務": ["4689.T", "4755.T", "6098.T", "3773.T", "4812.T"]
};
//美股
const industryStocksUS = {
    "半導體": ["NVDA", "AMD", "TSM", "QCOM", "INTC", "DELL", "ASML", "TXN", "MRVL", "LRCX"],
    "IC 設計": ["AVGO", "TXN", "MRVL", "ON", "ADI", "MPWR", "SWKS", "MCHP", "NXPI", "SLAB"],
    "電腦及周邊設備": ["HPQ", "DELL", "AAPL", "MSFT", "LOGI", "IBM", "HPE", "LENOVO", "ASUS", "ACER"],
    "網通設備": ["CSCO", "JNPR", "ANET", "FFIV", "EXTR", "NOK", "ERIC", "HPE", "UBNT", "VIAVI"],
    "記憶體": ["MU", "WDC", "STX", "INTC", "NVDA", "SKHYNIX", "SAMSUNG", "KIOXIA", "SIMO", "NANYA"],
    "載板": ["CCMP", "KLIC", "LRCX", "AMAT", "UCTT", "TOKYO", "ASM", "MKSI", "DAIFUKU", "HERMLE"],
    "太陽能": ["ENPH", "SEDG", "FSLR", "CSIQ", "RUN", "JKS", "SPWR", "VSLR", "MAXN", "SHLS"],
    "鋼鐵": ["X", "NUE", "STLD", "CMC", "CLF", "MT", "RS", "TMST", "PKX", "TATASTEEL"],
    "金融保險": ["JPM", "BAC", "C", "WFC", "GS", "MS", "USB", "PNC", "AXP", "BLK"],
    "汽車零組件": ["BWA", "LEA", "DLPH", "GM", "F", "TSLA", "STLA", "TM", "HMC", "RACE"],
    "電子零組件": ["TEL", "APH", "JBL", "GLW", "AVT", "QRVO", "MMSI", "TDY", "TTMI", "ADI"],
    "電動車相關": ["TSLA", "RIVN", "LCID", "NIO", "XPEV", "BYDDF", "FSR", "KNDI", "POLA", "F"],
    "光學鏡頭": ["LITE", "COHR", "IIVI", "VIAV", "KEYS", "AAXN", "AMS", "HOLX", "CREE", "ZBRA"],
    "塑料及化工": ["DOW", "LYB", "EMN", "PPG", "SHW", "HUN", "CE", "FMC", "AVNT", "RPM"],
    "醫療設備": ["ISRG", "MDT", "SYK", "BSX", "ZBH", "ALGN", "TFX", "HRC", "PEN", "EW"],
    "食品飲料": ["KO", "PEP", "MDLZ", "KHC", "COST", "GIS", "SYY", "HSY", "K", "TSN"],
    "航運物流": ["UPS", "FDX", "XPO", "CHRW", "JBHT", "ZTO", "DPW", "SATS", "FWRD", "MATX"],
    "能源相關": ["XOM", "CVX", "SLB", "COP", "PSX", "HAL", "OXY", "EOG", "ENB", "MRO"],
    "電商及零售": ["AMZN", "EBAY", "WMT", "TGT", "COST", "SHOP", "MELI", "JD", "PDD", "BABA"],
    "科技服務": ["CRM", "NOW", "SNOW", "DDOG", "OKTA", "ZS", "MDB", "PANW", "TWLO", "NET"]
};
//臺灣
const industryStocks = {
    "半導體": ["2330.TW", "2303.TW", "2308.TW", "2317.TW", "2360.TW", "2451.TW", "3474.TW", "3016.TW", "6669.TW", "8261.TW"],
    "IC 設計": ["2454.TW", "3034.TW", "3437.TW", "2379.TW", "3532.TW", "3529.TWO", "4968.TW", "8086.TWO", "6415.TW", "3014.TW"],
    "電腦及周邊設備": ["2357.TW", "2377.TW", "2382.TW", "2392.TW", "2324.TW", "2385.TW", "2367.TW", "6206.TW", "6668.TW", "2327.TW"],
    "網通設備": ["2345.TW", "2419.TW", "6285.TW", "3023.TW", "2415.TW", "2332.TW", "3596.TW", "3088.TWO", "4979.TWO", "3491.TWO"],
    "記憶體": ["2344.TW", "3006.TW", "3474.TW", "2324.TW", "2337.TW", "8261.TW", "3579.TWO", "6669.TW", "2363.TW", "3008.TW"],
    "載板": ["3037.TW", "8046.TW", "3189.TW", "2368.TW", "6147.TWO", "6269.TW", "8069.TWO", "8150.TW", "3093.TWO", "2383.TW"],
    "太陽能": ["6244.TWO", "3576.TW", "3691.TWO", "6806.TW", "3027.TW", "6438.TW", "3686.TW", "6409.TW", "6443.TW", "3579.TWO"],
    "鋼鐵": ["2002.TW", "2027.TW", "2014.TW", "2015.TW", "2022.TW", "2038.TW", "2020.TW", "2023.TW", "2017.TW", "2031.TW"],
    "金融保險": ["2882.TW", "2881.TW", "2891.TW", "2884.TW", "2883.TW", "2880.TW", "2885.TW", "2886.TW", "2887.TW", "2888.TW"],
    "汽車零組件": ["2201.TW", "1522.TW", "2231.TW", "2233.TW", "2204.TW", "2227.TW", "1514.TW", "2228.TW", "2236.TW", "2238.TWO"],
    "電子零組件": ["2382.TW", "2392.TW", "2327.TW", "2312.TW", "2324.TW", "3030.TW", "3374.TWO", "6146.TWO", "6243.TW", "3406.TW"],
    "電動車相關": ["2308.TW", "6533.TW", "5227.TWO", "3026.TW", "2305.TW", "6415.TW", "6531.TW", "6666.TW", "8086.TWO", "3005.TW"],
    "光學鏡頭": ["3406.TW", "3231.TW", "6209.TW", "2383.TW", "2409.TW", "6241.TWO", "3441.TWO", "6182.TWO", "6698.TW", "4960.TW"],
    "塑料及化工": ["1301.TW", "1303.TW", "1314.TW", "1305.TW", "1308.TW", "1326.TW", "1336.TWO", "1313.TW", "2108.TW", "1316.TW"],
    "醫療設備": ["4105.TWO", "4123.TWO", "9919.TW", "4114.TWO", "4133.TW", "6612.TWO", "4192.TWO", "4164.TW", "4107.TWO", "4183.TWO"],
    "食品飲料": ["1216.TW", "1227.TW", "2912.TW", "1210.TW", "1203.TW", "1231.TW", "1201.TW", "1206.TWO", "1215.TW", "1229.TW"],
    "航運物流": ["2603.TW", "2609.TW", "2615.TW", "5608.TW", "2617.TW", "2637.TW", "2642.TW", "5607.TW", "2605.TW", "5609.TWO"],
    "能源相關": ["2601.TW", "6505.TW", "1605.TW", "1608.TW", "1102.TW", "2106.TW", "1513.TW", "1708.TW", "9933.TW", "6239.TW"],
    "電商及零售": ["2642.TW", "2923.TW", "2915.TW", "2913.TW", "2910.TW", "2945.TWO", "2439.TW", "2727.TW", "2736.TWO", "2734.TWO"],
    "科技服務": ["3026.TW", "6147.TWO", "6438.TW", "3583.TW", "3682.TW", "3689.TW", "4931.TW", "6187.TWO", "6183.TW", "3593.TW"]
};

// 更新市場切換邏輯
function updateMarket(button) {
    currentMarket = button.getAttribute("data-market");

    document.querySelectorAll(".market-filters button").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const marketTitle = document.getElementById("marketTitle");
    if (currentMarket === "Global") {
        marketTitle.textContent = "全球市場熱力圖";
        loadGlobalMarketHeatmap();
    } else if (currentMarket === "US") {
        marketTitle.textContent = "美股市場焦點";
        loadIndustryData();
    } else if (currentMarket === "JP") {
        marketTitle.textContent = "日股市場焦點";
        loadIndustryData();
    } else if (currentMarket === "EU") {
        marketTitle.textContent = "歐股市場焦點";
        loadIndustryData();
    } else if (currentMarket === "TW") {
        marketTitle.textContent = "台股市場焦點";
        // loadIndustryData();
        loadTaiwanTreemap();
    }
}

// 獲取單一股票的歷史數據並計算指定時間段的變化百分比
async function fetchHistoricalPercentageChange(stockSymbol, timeframe) {
    const url = `${BASE_URL}historical-price-eod/full?symbol=${stockSymbol}`;
    console.log(`Fetching historical data for ${stockSymbol} with timeframe: ${timeframe}`);

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Error fetching historical data for ${stockSymbol}`);
        }

        const data = await response.json();
        const historicalPrices = data.historical;

        if (!historicalPrices || historicalPrices.length < 2) {
            console.warn(`Insufficient historical data for ${stockSymbol}`);
            return 0;
        }

        // 確保數據按日期降序排列
        historicalPrices.sort((a, b) => new Date(b.date) - new Date(a.date));

        let latestClose = historicalPrices[0].close;
        let previousClose;

        if (timeframe === "ytd") {
            const targetDate = new Date(new Date().getFullYear(), 0, 1); // 當年 1 月 1 日
            const filteredPrices = historicalPrices.filter(item => new Date(item.date) <= targetDate);

            previousClose = filteredPrices.length
                ? filteredPrices[filteredPrices.length - 1].close // 最近的有效交易日收盤價
                : historicalPrices[historicalPrices.length - 1]?.close; // 如果沒有，則取最舊數據
        } else {
            const targetDate = new Date();
            if (timeframe === "1m") targetDate.setMonth(targetDate.getMonth() - 1);
            else if (timeframe === "3m") targetDate.setMonth(targetDate.getMonth() - 3);
            else if (timeframe === "1y") targetDate.setFullYear(targetDate.getFullYear() - 1);

            previousClose = historicalPrices.find(item => new Date(item.date) <= targetDate)?.close;
        }

        if (!previousClose) {
            console.warn(`No data for ${stockSymbol} at target timeframe: ${timeframe}`);
            return 0;
        }

        return ((latestClose - previousClose) / previousClose) * 100;
    } catch (error) {
        console.error(`Error fetching historical percentage change for ${stockSymbol}:`, error);
        return 0;
    }
}

// 修改計算產業表現邏輯
async function calculateIndustryPerformance(industryData) {
    const industryPerformance = {};

    for (const [industry, stocks] of Object.entries(industryData)) {
        // 使用 Promise.all 同時處理多隻股票的數據請求
        const changes = await Promise.all(
            stocks.map(stock => fetchHistoricalPercentageChange(stock, currentTimeframe))
        );

        // 過濾有效數據，並計算平均漲跌幅
        const validChanges = changes.filter(change => !isNaN(change));
        const totalChange = validChanges.reduce((sum, change) => sum + change, 0);
        industryPerformance[industry] = validChanges.length > 0 ? totalChange / validChanges.length : 0;
    }

    console.log("Calculated Industry Performance (Parallel):", industryPerformance);
    return industryPerformance;
}

// 修改產業數據選擇邏輯
async function loadIndustryData() {
    const industryGrid = document.getElementById("industryGrid");
    industryGrid.innerHTML = `
        <div style="align-items: center;">
            <p style="align-items: center;">Loading...</p>
        </div>
    `;

    try {
        let industryData;
        if (currentMarket === "TW") {
            industryData = industryStocks;
        } else if (currentMarket === "US") {
            industryData = industryStocksUS;
        } else if (currentMarket === "JP") {
            industryData = industryStocksJP;
        } else if (currentMarket === "EU") {
            industryData = industryStocksEU;
        }

        const performanceData = await calculateIndustryPerformance(industryData);

        industryGrid.innerHTML = Object.entries(performanceData)
            .map(([industry, performance]) => {
                const color = getColorByPerformance(performance);
                const stocks = industryData[industry].join(", ");   // 產業對應的股票代碼
                return `
                    <div class="industry-item" style="background-color: ${color};" data-stocks="${stocks}">
                        <span>${industry}</span>
                        <strong>${performance.toFixed(2)}%</strong>
                    </div>
                `;
            })
            .join("");
    } catch (error) {
        console.error("Error loading industry data:", error);
        industryGrid.innerHTML = "<p>Failed to load industry data. Please try again later.</p>";
    }
}

// 更新時間範圍並重新加載數據
function updateTimeframe(button) {
    currentTimeframe = button.getAttribute("data-timeframe");

    // 更新按鈕樣式
    document.querySelectorAll(".time-filters button").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // 依照市場類型進行數據加載
    if (currentMarket === "Global") {
        loadGlobalMarketHeatmap();
    } else {
        loadIndustryData();
    }
}

function getFormattedDate(monthsOffset = 0) {
    const date = new Date();
    date.setMonth(date.getMonth() - monthsOffset);
    return date.toISOString().split('T')[0];
}

function calculateCumulativeChange(data, fromDate, toDate) {
    let availableDates = data.map(entry => entry.date);

    console.log("Available Dates in API Response:", availableDates);
    console.log(`Checking for data between ${fromDate} and ${toDate}`);

    function getClosestDate(targetDate, availableDates) {
        return availableDates.reduce((closest, current) => {
            return Math.abs(new Date(current) - new Date(targetDate)) <
            Math.abs(new Date(closest) - new Date(targetDate))
                ? current
                : closest;
        });
    }

    let adjustedFromDate = getClosestDate(fromDate, availableDates);
    console.log(`Adjusted From Date: ${adjustedFromDate}`);

    const relevantData = data.filter(entry =>
        new Date(entry.date) >= new Date(adjustedFromDate) && new Date(entry.date) <= new Date(toDate)
    );

    function computeGrowthRate(changes) {
        if (changes.length === 0) return 0;
        return (changes.reduce((acc, change) => acc * (1 + change / 100), 1) - 1) * 100;
    }

    return {
        "基本材料": computeGrowthRate(relevantData.map(d => d.basicMaterialsChangesPercentage ?? 0)),
        "通訊服務": computeGrowthRate(relevantData.map(d => d.communicationServicesChangesPercentage ?? 0)),
        "消費性周期": computeGrowthRate(relevantData.map(d => d.consumerCyclicalChangesPercentage ?? 0)),
        "消費性防禦": computeGrowthRate(relevantData.map(d => d.consumerDefensiveChangesPercentage ?? 0)),
        "能源": computeGrowthRate(relevantData.map(d => d.energyChangesPercentage ?? 0)),
        "金融服務": computeGrowthRate(relevantData.map(d => d.financialServicesChangesPercentage ?? 0)),
        "醫療保健": computeGrowthRate(relevantData.map(d => d.healthcareChangesPercentage ?? 0)),
        "工業": computeGrowthRate(relevantData.map(d => d.industrialsChangesPercentage ?? 0)),
        "房地產": computeGrowthRate(relevantData.map(d => d.realEstateChangesPercentage ?? 0)),
        "科技": computeGrowthRate(relevantData.map(d => d.technologyChangesPercentage ?? 0)),
        "公用事業": computeGrowthRate(relevantData.map(d => d.utilitiesChangesPercentage ?? 0))
    };
}

async function loadGlobalMarketHeatmap() {
    const industryGrid = document.getElementById("industryGrid");
    industryGrid.innerHTML = `<p>Loading Global Market Heatmap...</p>`;

    try {
        // 🔸 修改處：在 API URL 中加上 &limit=365 (或你需要的更大天數)
        const apiUrl = `${BASE_URL}sector-performance-history?limit=365`;
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Failed to fetch global market data");

        const data = await response.json();
        console.log("API 回應數據:", data);

        // 檢查回傳是否為陣列
        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("Invalid API response format");
        }

        // 直接用 map 處理
        const formattedData = data.map(item => {
            return {
                date: item.date, // 已經是 "YYYY-MM-DD" 格式的日期
                basicMaterialsChangesPercentage: parseFloat(item.basicMaterialsChangesPercentage) || 0,
                communicationServicesChangesPercentage: parseFloat(item.communicationServicesChangesPercentage) || 0,
                consumerCyclicalChangesPercentage: parseFloat(item.consumerCyclicalChangesPercentage) || 0,
                consumerDefensiveChangesPercentage: parseFloat(item.consumerDefensiveChangesPercentage) || 0,
                energyChangesPercentage: parseFloat(item.energyChangesPercentage) || 0,
                financialServicesChangesPercentage: parseFloat(item.financialServicesChangesPercentage) || 0,
                healthcareChangesPercentage: parseFloat(item.healthcareChangesPercentage) || 0,
                industrialsChangesPercentage: parseFloat(item.industrialsChangesPercentage) || 0,
                realEstateChangesPercentage: parseFloat(item.realEstateChangesPercentage) || 0,
                technologyChangesPercentage: parseFloat(item.technologyChangesPercentage) || 0,
                utilitiesChangesPercentage: parseFloat(item.utilitiesChangesPercentage) || 0
            };
        });

        console.log("Formatted Data (dates):", formattedData.map(d => d.date));

        // 選擇不同 timeframe
        const timeframeMap = {
            "1m": getFormattedDate(1),
            "3m": getFormattedDate(3),
            "ytd": new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0],
            "1y": getFormattedDate(12)
        };
        const fromDate = timeframeMap[currentTimeframe] || getFormattedDate(1);
        const toDate = new Date().toISOString().split('T')[0];

        console.log(`Calculating cumulative change from ${fromDate} to ${toDate}`);

        const industryPerformance = calculateCumulativeChange(formattedData, fromDate, toDate);
        console.log("Calculated Industry Performance:", industryPerformance);

        // 更新畫面
        industryGrid.innerHTML = Object.entries(industryPerformance)
            .map(([industry, performance]) => {
                const color = getColorByPerformance(performance);
                return `
                    <div class="industry-item" style="background-color: ${color};">
                        <span>${industry}</span>
                        <strong>${performance.toFixed(2)}%</strong>
                    </div>
                `;
            })
            .join("");
    } catch (error) {
        console.error("Error loading global market heatmap:", error);
        industryGrid.innerHTML = "<p>Failed to load global market data. Please try again later.</p>";
    }
}

function getColorByPerformance(performance) {
    return performance >= 0 ? "#f28b82" : "#81c995"; // 紅色表示上漲，綠色表示下跌
}

async function fetchTaiwanMarketData() {
    // 透過篩選器獲取所有在台灣證券交易所 (TWSE) 上市、有市值的公司
    const url = `${BASE_URL}company-screener?country=TW&exchange=TWSE&marketCapMoreThan=0&limit=2000`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`無法獲取台股市場數據: ${response.statusText}`);
        }
        const data = await response.json();
        console.log("從 FMP API 獲取的台股原始數據:", data);
        return data;
    } catch (error) {
        console.error("獲取台股數據失敗:", error);
        return []; // 如果失敗，返回空陣列
    }
}

function transformDataForTreemap(marketData) {
    // 使用 Map 來高效地對產業進行分組
    const industryMap = new Map();

    marketData.forEach(stock => {
        // 確保有產業名稱和市值數據
        if (stock.industry && stock.marketCap) {
            // 如果這個產業還沒在 Map 中，就初始化一個
            if (!industryMap.has(stock.industry)) {
                industryMap.set(stock.industry, {
                    name: stock.industry,
                    children: []
                });
            }

            // 將股票資訊加入對應產業的 children 陣列中
            industryMap.get(stock.industry).children.push({
                name: stock.companyName, // 股票名稱
                symbol: stock.symbol,    // 股票代碼
                value: stock.marketCap,  // 方塊大小依據 -> 市值
                change: stock.changesPercentage // 方塊顏色依據 -> 漲跌幅
            });
        }
    });

    // 將 Map 的 values 轉換為陣列，這就是 ECharts 需要的最終格式
    return Array.from(industryMap.values());
}

async function loadTaiwanTreemap() {
    const industryGrid = document.getElementById("industryGrid");
    // 顯示載入中訊息
    industryGrid.innerHTML = `<p>正在載入台股市場熱力圖...</p>`;

    // 初始化 ECharts 實例，將其掛載到 industryGrid 這個 DOM 元素上
    // 注意：要先清空容器，再初始化，避免重複掛載
    const myChart = echarts.init(industryGrid);

    try {
        // 1. 獲取數據
        const marketData = await fetchTaiwanMarketData();
        if (marketData.length === 0) {
            industryGrid.innerHTML = "<p>無法載入台股數據，請稍後再試。</p>";
            return;
        }

        // 2. 轉換數據格式
        const treemapData = transformDataForTreemap(marketData);
        console.log("轉換後準備給 ECharts 的數據:", treemapData);

        // 3. 設定 ECharts 的配置選項
        const option = {
            tooltip: { // 滑鼠懸浮時的提示框
                formatter: function (info) {
                    // info.data 包含了我們在上面傳入的個股資訊
                    const data = info.data;
                    if (data.symbol) { // 確保是個股，而不是產業
                        return [
                            `<strong>${data.name} (${data.symbol})</strong><br/>`,
                            `市值: ${(data.value / 1e8).toFixed(2)} 億<br/>`,
                            `漲跌幅: <span style="color: ${data.change >= 0 ? 'red' : 'green'};">${data.change.toFixed(2)}%</span>`
                        ].join('');
                    }
                    return '';
                }
            },
            series: [{
                type: 'treemap',
                data: treemapData, // 將我們處理好的數據放入
                visibleMin: 300, // 當方塊太小時不顯示文字
                label: { // 方塊上的文字設定
                    show: true,
                    formatter: '{b}', // b 代表 name
                    color: '#fff',
                    fontSize: 14
                },
                upperLabel: { // 父層級（產業）的文字設定
                    show: true,
                    height: 30,
                    color: '#fff',
                    fontSize: 16,
                    fontWeight: 'bold'
                },
                itemStyle: { // 方塊樣式
                    borderColor: '#333',
                    borderWidth: 1,
                    gapWidth: 1
                },
                // 視覺映射：根據漲跌幅（我們存放在 'change' 屬性中）來決定顏色
                visualDimension: 'change',
                visualMap: {
                    type: 'piecewise', // 分段型
                    pieces: [ // 自定義分段和顏色
                        {min: 5, color: '#d94e5d'},   // 大漲 (深紅)
                        {min: 0, max: 5, color: '#f28b82'}, // 漲 (淺紅)
                        {min: -5, max: 0, color: '#81c995'},// 跌 (淺綠)
                        {max: -5, color: '#2e8b57'}    // 大跌 (深綠)
                    ],
                    show: false // 不顯示顏色圖例
                }
            }]
        };

        // 使用配置項和數據顯示圖表
        myChart.setOption(option);

    } catch (error) {
        console.error("渲染台股 Treemap 失敗:", error);
        industryGrid.innerHTML = "<p>渲染圖表時發生錯誤。</p>";
    }
}
//////////////////////////////////////////////////////////////////////////////

const LOG_QUERY_API_ENDPOINT = 'https://api.poseidonllp.com/api/log_query'; // 替換成你的實際 API 端點

async function logUserQuery(market, queryText) {
    const token = localStorage.getItem('authToken');
    const payload = {
        market,
        query: queryText,
        timestamp: new Date().toISOString()
    };
    const res = await fetch('https://api.poseidonllp.com/api/log_query', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify(payload)
    });
    if (!res.ok) {
        console.error('紀錄失敗', await res.text());
    }
}

function fetchStock() {
    const stockSymbolInput = document.getElementById('stockSymbol');
    const stockSymbol = stockSymbolInput.value.trim().toUpperCase();
    const outputSymbolElement = document.getElementById('outputSymbol');
    const previousSymbol = outputSymbolElement.getAttribute('data-last-symbol');

    if (!stockSymbol) {
        // alert('Please enter a U.S. stock symbol.'); // 你可以選擇是否彈出提示
        return null;
    }

    // 只有當股票代碼有效且與上次不同時才執行主要邏輯
    // 或者當股票代碼與上次相同但仍然希望記錄並可能刷新數據時
    if (stockSymbol && (stockSymbol !== previousSymbol)) {
        logUserQuery('US', stockSymbol); // **記錄查詢**

        outputSymbolElement.innerText = '目前查詢：' + stockSymbol;
        outputSymbolElement.setAttribute('data-last-symbol', stockSymbol);

        // Clear previous company data
        const companyProfileContainer = document.getElementById('companyProfileContainer');
        if (companyProfileContainer) {
            companyProfileContainer.innerHTML = '<div class="market-loading-state">正在載入公司資訊...</div>';
        }

        const priceContainer = document.getElementById('PriceContainer');
        if (priceContainer) {
            priceContainer.innerHTML = '<div class="market-loading-state">正在載入即時報價...</div>';
        }

        const containers = [
            'incomeStatementContainer',
            'balanceSheetContainer',
            'cashflowContainer',
            'earningsCallTranscriptContainer',
            'earningsCallCalendarContainer',
            'historicalEarningsContainer',
            'stockDividendCalendarContainer',
            'insiderTradesContainer'
        ];

        containers.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = '';
            }
        });

        const sections = document.querySelectorAll('.section'); // 確保 .section 元素存在且 collapseSection 已定義
        sections.forEach(section => {
            section.classList.remove('fixed');
            if (typeof collapseSection === 'function') { // 檢查函數是否存在
                collapseSection(section);
            }
        });

        // Fetch and display company profile and price information
        Promise.all([
            fetchCompanyProfile(stockSymbol), // 確保這些函數已定義
            fetchCompanyPrice(stockSymbol)
        ]).then(() => {
            setTimeout(() => {
                if (typeof clearSuggestions === 'function') { // 檢查函數是否存在
                    clearSuggestions();
                }
            }, 1500); // 延迟1秒后清除建议框
        });
    } else if (stockSymbol && stockSymbol === previousSymbol) {
        // 如果代碼相同，選擇性記錄重複查詢
        logUserQuery('US', stockSymbol); // **記錄重複查詢 (可選)**
        console.log("US Stock: Same symbol as previous, query logged again (optional).");
        // 這裡可以根據需求決定是否需要重新獲取數據或執行其他操作
    }

    return stockSymbol;
}

function fetchJPStock() {
    const stockSymbolInput = document.getElementById('jpStockSymbol');
    const rawSymbol = stockSymbolInput.value.trim();
    const outputSymbolElement = document.getElementById('outputSymbolJP');
    const previousSymbol = outputSymbolElement.getAttribute('data-last-symbol');

    if (!rawSymbol) {
        // alert('Please enter a Japanese stock symbol.');
        return null;
    }

    const stockSymbol = rawSymbol.toUpperCase().endsWith('.T') ? rawSymbol.toUpperCase() : `${rawSymbol}.T`;

    if (stockSymbol && (stockSymbol !== previousSymbol)) {
        logUserQuery('JP', rawSymbol); // **記錄查詢 (使用原始輸入)**

        outputSymbolElement.innerText = 'Current query: ' + stockSymbol;
        outputSymbolElement.setAttribute('data-last-symbol', stockSymbol);

        // Clear previous company data
        const companyProfileContainerJP = document.getElementById('companyProfileContainerJP');
        if (companyProfileContainerJP) {
            companyProfileContainerJP.innerHTML = '';
        }

        const priceContainerJP = document.getElementById('PriceContainerJP');
        if (priceContainerJP) {
            priceContainerJP.innerHTML = '';
        }

        const containers = [
            'incomeStatementContainerJP',
            'balanceSheetContainerJP',
            'cashflowContainerJP',
            'earningsCallTranscriptContainerJP',
            'earningsCallCalendarContainerJP',
            'historicalEarningsContainerJP',
            'stockDividendCalendarContainerJP',
            'insiderTradesContainerJP'
        ];
        containers.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = '';
            }
        });

        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('fixed');
            if (typeof collapseSection === 'function') {
                collapseSection(section);
            }
        });

        Promise.all([
            fetchJPCompanyProfile(stockSymbol),
            fetchJPCompanyPrice(stockSymbol)
        ]).then(() => {
            setTimeout(() => {
                if (typeof clearSuggestions === 'function') {
                    clearSuggestions();
                }
            }, 1500);
        });
    } else if (stockSymbol && stockSymbol === previousSymbol) {
        logUserQuery('JP', rawSymbol); // **記錄重複查詢 (可選)**
        console.log("JP Stock: Same symbol as previous, query logged again (optional).");
    }

    return stockSymbol;
}

async function fetchStockExchange(stockSymbol) {
    // 此函數保持不變，因為它不直接由用戶觸發查詢記錄
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}&market=TW`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.status}`);
        }
        const data = await response.json();
        if (!Array.isArray(data)) { // API 可能返回非陣列錯誤
            console.error('API did not return an array for stock exchange search:', data);
            return null;
        }
        const filteredData = data.filter(item => item.symbol && (item.symbol.endsWith('.TW') || item.symbol.endsWith('.TWO')));
        if (filteredData.length > 0) {
            const match = filteredData.find(item => item.symbol.split('.')[0] === stockSymbol);
            return match ? match.exchangeShortName : null;
        } else {
            return null;
        }
    } catch (error) {
        console.error('Error fetching stock exchange:', error);
        return null;
    }
}

async function fetchTWStock() {
    const stockSymbolInput = document.getElementById('twStockSymbol');
    const stockSymbol = stockSymbolInput.value.trim(); // 原始輸入
    const outputSymbolElement = document.getElementById('outputSymbolTW');
    const previousSymbol = outputSymbolElement.getAttribute('data-last-symbol');

    if (!stockSymbol) {
        // alert('Please enter a Taiwan stock symbol.');
        return null;
    }

    const exchangeShortName = await fetchStockExchange(stockSymbol);
    if (!exchangeShortName) {
        alert('无法判断股票代码所属的交易所 (Exchange not determinable for: ' + stockSymbol + ')');
        return null;
    }

    let fullStockSymbol = '';
    if (exchangeShortName === 'TAI') {
        fullStockSymbol = stockSymbol + '.TW';
    } else if (exchangeShortName === 'TWO') {
        fullStockSymbol = stockSymbol + '.TWO';
    } else {
        alert('未知的交易所类型 (Unknown exchange type for: ' + stockSymbol + ')');
        return null;
    }

    if (fullStockSymbol && (fullStockSymbol !== previousSymbol)) {
        logUserQuery('TW', stockSymbol); // **記錄查詢 (使用原始輸入)**

        outputSymbolElement.innerText = 'Current query: ' + fullStockSymbol;
        outputSymbolElement.setAttribute('data-last-symbol', fullStockSymbol);

        const companyProfileContainerTW = document.getElementById('companyProfileContainerTW');
        if (companyProfileContainerTW) {
            companyProfileContainerTW.innerHTML = '';
        }
        const priceContainerTW = document.getElementById('PriceContainerTW');
        if (priceContainerTW) {
            priceContainerTW.innerHTML = '';
        }
        const containers = [
            'incomeStatementContainerTW',
            'balanceSheetContainerTW',
            'cashflowContainerTW',
        ];
        containers.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = '';
            }
        });
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('fixed');
            if (typeof collapseSection === 'function') {
                collapseSection(section);
            }
        });

        Promise.all([
            fetchTWCompanyProfile(fullStockSymbol),
            fetchTWCompanyPrice(fullStockSymbol)
        ]).then(() => {
            setTimeout(() => {
                if (typeof clearSuggestions === 'function') {
                    clearSuggestions();
                }
            }, 1500);
        });
    } else if (fullStockSymbol && fullStockSymbol === previousSymbol) {
        logUserQuery('TW', stockSymbol); // **記錄重複查詢 (可選)**
        console.log("TW Stock: Same symbol as previous, query logged again (optional).");
    }

    return fullStockSymbol;
}

function fetchEUStock() {
    const stockSymbolInput = document.getElementById('euStockSymbol');
    const stockSymbol = stockSymbolInput.value.trim().toUpperCase();
    const outputSymbolElement = document.getElementById('outputSymbolEU');
    const previousSymbol = outputSymbolElement.getAttribute('data-last-symbol');

    if (!stockSymbol) {
        // alert('Please enter an EU stock symbol.');
        return null;
    }

    if (stockSymbol && (stockSymbol !== previousSymbol)) {
        logUserQuery('EU', stockSymbol); // **記錄查詢**

        outputSymbolElement.innerText = 'Current query: ' + stockSymbol;
        outputSymbolElement.setAttribute('data-last-symbol', stockSymbol);

        const companyProfileContainerEU = document.getElementById('companyProfileContainerEU');
        if (companyProfileContainerEU) {
            companyProfileContainerEU.innerHTML = '';
        }
        const priceContainerEU = document.getElementById('PriceContainerEU');
        if (priceContainerEU) {
            priceContainerEU.innerHTML = '';
        }
        const containersEU = [
            'incomeStatementContainerEU', 'balanceSheetContainerEU', 'cashflowContainerEU',
            'earningsCallTranscriptContainerEU', 'earningsCallCalendarContainerEU',
            'historicalEarningsContainerEU', 'stockDividendCalendarContainerEU', 'insiderTradesContainerEU'
        ];
        containersEU.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = '';
            }
        });
        const sectionsEU = document.querySelectorAll('.section');
        sectionsEU.forEach(section => {
            section.classList.remove('fixed');
            if (typeof collapseSection === 'function') {
                collapseSection(section);
            }
        });

        Promise.all([
            fetchEUCompanyProfile(stockSymbol),
            fetchEUCompanyPrice(stockSymbol)
        ]).then(() => {
            setTimeout(() => {
                if (typeof clearSuggestions === 'function') {
                    clearSuggestions();
                }
            }, 1500);
        });
    } else if (stockSymbol && stockSymbol === previousSymbol) {
        logUserQuery('EU', stockSymbol); // **記錄重複查詢 (可選)**
        console.log("EU Stock: Same symbol as previous, query logged again (optional).");
    }

    return stockSymbol;
}

function fetchKRStock() {
    const stockSymbolInput = document.getElementById('krStockSymbol');
    const rawSymbol = stockSymbolInput.value.trim().toUpperCase();
    const stockSymbol = rawSymbol && !/\.(KS|KQ)$/i.test(rawSymbol) ? `${rawSymbol}.KS` : rawSymbol;
    const outputSymbolElement = document.getElementById('outputSymbolKR');
    const previousSymbol = outputSymbolElement.getAttribute('data-last-symbol');

    if (!stockSymbol) {
        // alert('Please enter a Korean stock symbol.');
        return null;
    }

    if (stockSymbol && (stockSymbol !== previousSymbol)) {
        logUserQuery('KR', stockSymbol); // **記錄查詢**

        outputSymbolElement.innerText = 'Current query: ' + stockSymbol;
        outputSymbolElement.setAttribute('data-last-symbol', stockSymbol);

        const companyProfileContainerKR = document.getElementById('companyProfileContainerKR');
        if (companyProfileContainerKR) {
            companyProfileContainerKR.innerHTML = '';
        }
        const priceContainerKR = document.getElementById('PriceContainerKR');
        if (priceContainerKR) {
            priceContainerKR.innerHTML = '';
        }
        const containersKR = [
            'incomeStatementContainerKR', 'balanceSheetContainerKR', 'cashflowContainerKR',
            'earningsCallTranscriptContainerKR', 'earningsCallCalendarContainerKR',
            'historicalEarningsContainerKR', 'stockDividendCalendarContainerKR', 'insiderTradesContainerKR'
        ];
        containersKR.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = '';
            }
        });
        const sectionsKR = document.querySelectorAll('.section');
        sectionsKR.forEach(section => {
            section.classList.remove('fixed');
            if (typeof collapseSection === 'function') {
                collapseSection(section);
            }
        });

        Promise.all([
            fetchKRCompanyProfile(stockSymbol),
            fetchKRCompanyPrice(stockSymbol)
        ]).then(() => {
            setTimeout(() => {
                if (typeof clearSuggestions === 'function') {
                    clearSuggestions();
                }
            }, 1500);
        });
    } else if (stockSymbol && stockSymbol === previousSymbol) {
        logUserQuery('KR', stockSymbol); // **記錄重複查詢 (可選)**
        console.log("KR Stock: Same symbol as previous, query logged again (optional).");
    }

    return stockSymbol;
}

function fetchHKStock() {
    const stockSymbolInput = document.getElementById('hkStockSymbol');
    const rawSymbol = stockSymbolInput.value.trim();
    const outputSymbolElement = document.getElementById('outputSymbolHK');
    const previousSymbol = outputSymbolElement.getAttribute('data-last-symbol');

    if (!rawSymbol) {
        // alert('Please enter a Hong Kong stock symbol.');
        return null;
    }
    const normalizedCode = rawSymbol.replace(/^0+(?=\d{4}$)/, '');
    const stockSymbol = /\.HK$/i.test(normalizedCode) ? normalizedCode.toUpperCase() : `${normalizedCode}.HK`;

    if (stockSymbol && (stockSymbol !== previousSymbol)) {
        logUserQuery('HK', rawSymbol); // **記錄查詢 (使用原始輸入)**

        outputSymbolElement.innerText = 'Current query: ' + stockSymbol;
        outputSymbolElement.setAttribute('data-last-symbol', stockSymbol);

        const companyProfileContainerHK = document.getElementById('companyProfileContainerHK');
        if (companyProfileContainerHK) {
            companyProfileContainerHK.innerHTML = '';
        }
        const priceContainerHK = document.getElementById('PriceContainerHK');
        if (priceContainerHK) {
            priceContainerHK.innerHTML = '';
        }
        const containersHK = [
            'incomeStatementContainerHK', 'balanceSheetContainerHK', 'cashflowContainerHK',
            'earningsCallTranscriptContainerHK', 'earningsCallCalendarContainerHK',
            'historicalEarningsContainerHK', 'stockDividendCalendarContainerHK', 'insiderTradesContainerHK'
        ];
        containersHK.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = '';
            }
        });
        const sectionsHK = document.querySelectorAll('.section');
        sectionsHK.forEach(section => {
            section.classList.remove('fixed');
            if (typeof collapseSection === 'function') {
                collapseSection(section);
            }
        });

        Promise.all([
            fetchHKCompanyProfile(stockSymbol),
            fetchHKCompanyPrice(stockSymbol)
        ]).then(() => {
            setTimeout(() => {
                if (typeof clearSuggestions === 'function') {
                    clearSuggestions();
                }
            }, 1500);
        });
    } else if (stockSymbol && stockSymbol === previousSymbol) {
        logUserQuery('HK', rawSymbol); // **記錄重複查詢 (可選)**
        console.log("HK Stock: Same symbol as previous, query logged again (optional).");
    }

    return stockSymbol;
}

function fetchCNStock() {
    const stockSymbolInput = document.getElementById('cnStockSymbol');
    const rawSymbol = stockSymbolInput.value.trim().toUpperCase();
    let stockSymbol = rawSymbol;
    if (rawSymbol && !/\.(SS|SZ)$/i.test(rawSymbol)) {
        stockSymbol = `${rawSymbol}.${rawSymbol.startsWith('6') ? 'SS' : 'SZ'}`;
    }
    const outputSymbolElement = document.getElementById('outputSymbolCN');
    const previousSymbol = outputSymbolElement.getAttribute('data-last-symbol');

    if (!stockSymbol) {
        // alert('Please enter a Chinese stock symbol.');
        return null;
    }

    if (stockSymbol && (stockSymbol !== previousSymbol)) {
        logUserQuery('CN', stockSymbol); // **記錄查詢**

        outputSymbolElement.innerText = 'Current query: ' + stockSymbol;
        outputSymbolElement.setAttribute('data-last-symbol', stockSymbol);

        const companyProfileContainerCN = document.getElementById('companyProfileContainerCN');
        if (companyProfileContainerCN) {
            companyProfileContainerCN.innerHTML = '';
        }
        const priceContainerCN = document.getElementById('PriceContainerCN');
        if (priceContainerCN) {
            priceContainerCN.innerHTML = '';
        }
        const containersCN = [
            'incomeStatementContainerCN', 'balanceSheetContainerCN', 'cashflowContainerCN',
            'earningsCallTranscriptContainerCN', 'earningsCallCalendarContainerCN',
            'historicalEarningsContainerCN', 'stockDividendCalendarContainerCN', 'insiderTradesContainerCN'
        ];
        containersCN.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = '';
            }
        });
        const sectionsCN = document.querySelectorAll('.section');
        sectionsCN.forEach(section => {
            section.classList.remove('fixed');
            if (typeof collapseSection === 'function') {
                collapseSection(section);
            }
        });

        Promise.all([
            fetchCNCompanyProfile(stockSymbol),
            fetchCNCompanyPrice(stockSymbol)
        ]).then(() => {
            setTimeout(() => {
                if (typeof clearSuggestions === 'function') {
                    clearSuggestions();
                }
            }, 1500);
        });
    } else if (stockSymbol && stockSymbol === previousSymbol) {
        logUserQuery('CN', stockSymbol); // **記錄重複查詢 (可選)**
        console.log("CN Stock: Same symbol as previous, query logged again (optional).");
    }

    return stockSymbol;
}

document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('authToken');
    if (!token) {
        window.location.href = '/';  // 重定向到登录页面
    } else {
        // 验证 token
        fetch('https://api.poseidonllp.com/api/verify-token', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Invalid token');
                }
                return response.json();
            })
            .then(data => {
                // Token 有效，显示页面内容
                document.body.style.display = 'block';
            })
            .catch(error => {
                // Token 无效，重定向到登录页面
                localStorage.removeItem('authToken');
                window.location.href = '/';
            });
    }
});

document.getElementById('stockSymbol').addEventListener('input', function(e) {
    e.target.value = e.target.value.toUpperCase();
});

function addEnterKeyListener(inputId, buttonSelector) {
    document.getElementById(inputId).addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            event.preventDefault(); // 防止表單提交
            document.querySelector(buttonSelector).click(); // 觸發按鈕點擊事件

            // 隱藏對應的建議框
            clearSuggestions();

            // 延遲 0.3 秒再次清除建議框，確保不會再次顯示
            setTimeout(() => {
                clearSuggestions();
            }, 500); // 300 毫秒
        }
    });
}

addEnterKeyListener("stockSymbol", "#usStockButton");
addEnterKeyListener("jpStockSymbol", "#jpStockButton");
addEnterKeyListener("twStockSymbol", "#twStockButton");
addEnterKeyListener("euStockSymbol", "#euStockButton");
addEnterKeyListener("krStockSymbol", "#krStockButton");
addEnterKeyListener("hkStockSymbol", "#hkStockButton");
addEnterKeyListener("cnStockSymbol", "#cnStockButton");

//////////////////建議/////////////////
//美股
// debounce 函數，延遲觸發事件
function debounce(func, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, args), delay);
    };
}

// 顯示"載入中"狀態
function showLoadingSuggestions(container) {
    container.innerHTML = '<div>Loading...</div>';
    container.classList.add('active');
}

// 顯示"無建議"狀態
function showNoSuggestions(container) {
    container.innerHTML = '<div>No suggestions available</div>';
    container.classList.add('active');
}

// 清空建議列表
function clearSuggestions(container = null) {
    if (!container) {
        // 根據不同的 input id 對應不同的建議框容器
        const inputId = document.activeElement.id;
        switch (inputId) {
            case 'stockSymbol':
                container = document.getElementById('suggestions');
                break;
            case 'jpStockSymbol':
                container = document.getElementById('suggestionsJP');
                break;
            case 'twStockSymbol':
                container = document.getElementById('suggestionsTW');
                break;
            case 'euStockSymbol':
                container = document.getElementById('suggestionsEU');
                break;
            case 'krStockSymbol':
                container = document.getElementById('suggestionsKR');
                break;
            case 'hkStockSymbol':
                container = document.getElementById('suggestionsHK');
                break;
            case 'cnStockSymbol':
                container = document.getElementById('suggestionsCN');
                break;
            case 'stock-input':
                container = document.getElementById('suggestions-container');
                break;
            case 'stock1-eu':
                container = document.getElementById('suggestions-stock1-eu');
                break;
            case 'stock2-eu':
                container = document.getElementById('suggestions-stock2-eu');
                break;
            case 'stock3-eu':
                container = document.getElementById('suggestions-stock3-eu');
                break;
            case 'stock4-eu':
                container = document.getElementById('suggestions-stock4-eu');
                break;
            case 'stock5-eu':
                container = document.getElementById('suggestions-stock5-eu');
                break;
            default:
                console.error('未知的輸入框 id');
                return;
        }
    }

    // 清空內容並隱藏建議框
    container.innerHTML = '';
    container.classList.remove('active');
}

// 通用的顯示建議列表函數
function displaySuggestions(suggestions, suggestionsContainer, inputId) {
    suggestionsContainer.innerHTML = '';
    if (suggestions.length > 0) {
        suggestions.forEach(symbol => {
            const suggestionDiv = document.createElement('div');
            suggestionDiv.textContent = symbol;
            suggestionDiv.addEventListener('click', () => {
                event.stopPropagation();
                document.getElementById(inputId).value = symbol;
                clearSuggestions(suggestionsContainer); // 清除當前的建議框
            });
            suggestionsContainer.appendChild(suggestionDiv);
        });
        suggestionsContainer.classList.add('active');
    } else {
        showNoSuggestions(suggestionsContainer);
    }
}

// 美股
const stockSymbolInput = document.getElementById('stockSymbol');
if (stockSymbolInput) {
    stockSymbolInput.addEventListener('input', debounce(async function() {
        const stockSymbol = this.value.trim().toUpperCase();
        const suggestionsContainer = document.getElementById('suggestions');

        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainer);
            const stockData = await fetchStockSuggestions(stockSymbol);
            if (this.value.trim().toUpperCase() === stockSymbol) {
                displaySuggestions(stockData, suggestionsContainer, 'stockSymbol');
            }
        } else {
            clearSuggestions(suggestionsContainer);
        }
    }, 100));
}

const stockInputGeneral = document.getElementById('stock-input');
if (stockInputGeneral) {
    stockInputGeneral.addEventListener('input', debounce(async function () {
        const query = this.value.trim().toUpperCase();
        const suggestionsContainer = document.getElementById('suggestions-container');

        if (query.length > 0) {
            suggestionsContainer.innerHTML = '<div>Loading...</div>';
            suggestionsContainer.classList.add('active');
            const suggestions = await fetchStockSuggestions(query);
            if (this.value.trim().toUpperCase() === query) {
                displaySuggestions(suggestions, suggestionsContainer, 'stock-input');
            }
        } else {
            clearSuggestions(suggestionsContainer);
        }
    }, 300));
}

document.addEventListener('input', debounce(async function (event) {
    // 確認事件目標是美股的輸入框
    if (event.target.matches('#stock1-us, #stock2-us, #stock3-us, #stock4-us, #stock5-us')) {
        const stockSymbol = event.target.value.trim().toUpperCase(); // 取得輸入內容
        const suggestionsContainerId = `suggestions-${event.target.id}`;
        const suggestionsContainer = document.getElementById(suggestionsContainerId);

        if (!suggestionsContainer) {
            console.error(`Suggestions container not found for: ${suggestionsContainerId}`);
            return;
        }

        // 當輸入內容有長度時顯示推薦框，否則隱藏
        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainer); // 顯示"載入中"狀態
            const stockData = await fetchStockSuggestions(stockSymbol);
            displaySuggestions(stockData, suggestionsContainer, event.target.id); // 顯示推薦內容
        } else {
            clearSuggestions(suggestionsContainer); // 清空並隱藏推薦框
        }
    }
}, 200));


async function fetchStockSuggestions(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const filteredData = data.filter(stock => stock.currency === 'USD');
        return filteredData.map(stock => stock.symbol);
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

// 歐股
const euStockSymbolInput = document.getElementById('euStockSymbol');

if (euStockSymbolInput) {
    euStockSymbolInput.addEventListener('input', debounce(async function() {
        const stockSymbol = this.value.trim().toUpperCase();
        const suggestionsContainerEU = document.getElementById('suggestionsEU');

        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainerEU);
            const stockData = await fetchStockSuggestionsEU(stockSymbol);
            if (this.value.trim().toUpperCase() === stockSymbol) {
                displaySuggestions(stockData, suggestionsContainerEU, 'euStockSymbol');
            }
        } else {
            clearSuggestions(suggestionsContainerEU);
        }
    }, 100));
}

document.addEventListener('input', debounce(async function (event) {
    // 確認事件目標是歐股的輸入框
    if (event.target.matches('#stock1-eu, #stock2-eu, #stock3-eu, #stock4-eu, #stock5-eu')) {
        const stockSymbol = event.target.value.trim().toUpperCase(); // 取得輸入內容
        const suggestionsContainerId = `suggestions-${event.target.id}`;
        const suggestionsContainer = document.getElementById(suggestionsContainerId);

        if (!suggestionsContainer) {
            console.error(`Suggestions container not found for: ${suggestionsContainerId}`);
            return;
        }

        // 當輸入內容有長度時顯示推薦框，否則隱藏
        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainer); // 顯示"載入中"狀態
            const stockData = await fetchStockSuggestionsEU(stockSymbol);
            displaySuggestions(stockData, suggestionsContainer, event.target.id); // 顯示推薦內容
        } else {
            clearSuggestions(suggestionsContainer); // 清空並隱藏推薦框
        }
    }
}, 200));

async function fetchStockSuggestionsEU(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}&market=EU`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const filteredData = data.filter(stock => stock.currency === 'EUR' || stock.currency === 'GBp');
        return filteredData.map(stock => stock.symbol);
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

// 日股
const jpStockSymbolInput = document.getElementById('jpStockSymbol');

if (jpStockSymbolInput) {
    jpStockSymbolInput.addEventListener('input', debounce(async function() {
        const stockSymbol = this.value.trim().toUpperCase();
        const suggestionsContainerJP = document.getElementById('suggestionsJP');

        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainerJP);
            const stockData = await fetchStockSuggestionsJP(stockSymbol);
            if (this.value.trim().toUpperCase() === stockSymbol) {
                displaySuggestions(stockData, suggestionsContainerJP, 'jpStockSymbol');
            }
        } else {
            clearSuggestions(suggestionsContainerJP);
        }
    }, 100));
}

async function fetchStockSuggestionsJP(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}&market=JP`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const filteredData = data.filter(stock => stock.currency === 'JPY');
        return filteredData.map(stock => stock.symbol.replace('.T', ''));
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

// 台股
const twStockSymbolInput = document.getElementById('twStockSymbol');

if (twStockSymbolInput) {
    twStockSymbolInput.addEventListener('input', debounce(async function() {
        const stockSymbol = this.value.trim().toUpperCase();
        const suggestionsContainerTW = document.getElementById('suggestionsTW');

        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainerTW);
            const stockData = await fetchStockSuggestionsTW(stockSymbol);
            if (this.value.trim().toUpperCase() === stockSymbol) {
                displaySuggestions(stockData, suggestionsContainerTW, 'twStockSymbol');
            }
        } else {
            clearSuggestions(suggestionsContainerTW);
        }
    }, 100));
}


async function fetchStockSuggestionsTW(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}&market=TW`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        let symbols = data.filter(stock => stock.currency === 'TWD')
            .map(stock => stock.symbol.replace('.TW', '').replace('O', ''));
        return symbols;
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

// 韓股
const krStockSymbolInput = document.getElementById('krStockSymbol');

if (krStockSymbolInput) {
    krStockSymbolInput.addEventListener('input', debounce(async function() {
        const stockSymbol = this.value.trim().toUpperCase();
        const suggestionsContainerKR = document.getElementById('suggestionsKR');

        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainerKR);
            const stockData = await fetchStockSuggestionsKR(stockSymbol);
            if (this.value.trim().toUpperCase() === stockSymbol) {
                displaySuggestions(stockData, suggestionsContainerKR, 'krStockSymbol');
            }
        } else {
            clearSuggestions(suggestionsContainerKR);
        }
    }, 100));
}

async function fetchStockSuggestionsKR(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}&market=KR`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const filteredData = data.filter(stock => stock.currency === 'KRW');
        return filteredData.map(stock => stock.symbol);
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

// 港股
const hkStockSymbolInput = document.getElementById('hkStockSymbol');

if (hkStockSymbolInput) {
    hkStockSymbolInput.addEventListener('input', debounce(async function() {
        const stockSymbol = this.value.trim().toUpperCase();
        const suggestionsContainerHK = document.getElementById('suggestionsHK');

        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainerHK);
            const stockData = await fetchStockSuggestionsHK(stockSymbol);
            if (this.value.trim().toUpperCase() === stockSymbol) {
                displaySuggestions(stockData, suggestionsContainerHK, 'hkStockSymbol');
            }
        } else {
            clearSuggestions(suggestionsContainerHK);
        }
    }, 100));
}

async function fetchStockSuggestionsHK(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}&market=HK`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const filteredData = data.filter(stock => stock.currency === 'HKD');
        return filteredData.map(stock => stock.symbol.replace('.HK', ''));
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

// 中國股
const cnStockSymbolInput = document.getElementById('cnStockSymbol');

if (cnStockSymbolInput) {
    cnStockSymbolInput.addEventListener('input', debounce(async function() {
        const stockSymbol = this.value.trim().toUpperCase();
        const suggestionsContainerCN = document.getElementById('suggestionsCN');

        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainerCN);
            const stockData = await fetchStockSuggestionsCN(stockSymbol);
            if (this.value.trim().toUpperCase() === stockSymbol) {
                displaySuggestions(stockData, suggestionsContainerCN, 'cnStockSymbol');
            }
        } else {
            clearSuggestions(suggestionsContainerCN);
        }
    }, 100));
}

async function fetchStockSuggestionsCN(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}search-symbol?query=${stockSymbol}&market=CN`;
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const filteredData = data.filter(stock => stock.currency === 'CNY');
        return filteredData.map(stock => stock.symbol);
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

//台股美股歐股
// 監聽 compare-multi 內的所有輸入框
document.addEventListener('input', debounce(async function(event) {
    if (event.target.matches('#stock1, #stock2, #stock3, #stock4, #stock5')) {
        const stockSymbol = event.target.value.trim().toUpperCase();
        const suggestionsContainerId = `suggestions-${event.target.id}`;
        let suggestionsContainer = document.getElementById(suggestionsContainerId);

        // 如果推薦框不存在，則動態建立
        if (!suggestionsContainer) {
            suggestionsContainer = document.createElement('div');
            suggestionsContainer.id = suggestionsContainerId;
            suggestionsContainer.classList.add('suggestions-container-multi');
            event.target.parentNode.appendChild(suggestionsContainer);
        }

        // 當輸入內容有長度時顯示推薦框，否則隱藏
        if (stockSymbol.length > 0) {
            showLoadingSuggestions(suggestionsContainer);
            const stockData = await fetchStockSuggestionsCombined(stockSymbol);
            displaySuggestionsCombined(stockData, suggestionsContainer, event.target.id);
        } else {
            clearSuggestions(suggestionsContainer);
        }
    }
}, 100));

// **請求台股、美股、歐股**
async function fetchStockSuggestionsCombined(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrls = {
        US: `${BASE_URL}search-symbol?query=${stockSymbol}`,
        EU: `${BASE_URL}search-symbol?query=${stockSymbol}`,
        TW: `${BASE_URL}search-symbol?query=${stockSymbol}`
    };

    try {
        // 發送所有請求
        const responses = await Promise.all([
            fetch(apiUrls.US).then(res => res.json()),
            fetch(apiUrls.EU).then(res => res.json()),
            fetch(apiUrls.TW).then(res => res.json())
        ]);

        // 美股 (USD)
        const usStocks = responses[0].filter(stock => stock.currency === 'USD')
            .map(stock => ({ symbol: stock.symbol, market: 'US' }));

        // 歐股 (EUR, GBp)
        const euStocks = responses[1].filter(stock => stock.currency === 'EUR' || stock.currency === 'GBp')
            .map(stock => ({ symbol: stock.symbol, market: 'EU' }));

        // 台股 (TWD) - 確保 .TW 和 .TWO 正確處理
        const twStocks = responses[2].filter(stock => stock.currency === 'TWD')
            .map(stock => {
                let symbol = stock.symbol;

                // 修正：移除 API 可能加上的 `O`
                symbol = symbol.replace('O.TW', '.TWO'); // 修正上櫃
                symbol = symbol.replace('O.TWO', '.TWO'); // 確保上櫃股票正確
                symbol = symbol.replace('.TW', '.TW'); // 確保上市股票正確

                // 確保只返回 .TW 或 .TWO 代碼
                if (symbol.endsWith('.TW') || symbol.endsWith('.TWO')) {
                    return { symbol, market: 'TW' };
                }
                return null; // 過濾掉無效代碼
            }).filter(stock => stock !== null); // 移除 `null` 值

        // 合併所有市場的建議結果
        return [...usStocks, ...euStocks, ...twStocks];
    } catch (error) {
        console.error('Error fetching stock data:', error);
        return [];
    }
}

// **顯示綜合推薦結果**
function displaySuggestionsCombined(suggestions, container, inputId) {
    container.innerHTML = '';
    if (suggestions.length > 0) {
        suggestions.forEach(({ symbol, market }) => {
            const suggestionDiv = document.createElement('div');
            suggestionDiv.textContent = `${symbol} (${market})`;
            suggestionDiv.addEventListener('click', () => {
                document.getElementById(inputId).value = symbol;
                clearSuggestions(container);
            });
            container.appendChild(suggestionDiv);
        });
        container.classList.add('active');
    } else {
        showNoSuggestions(container);
    }
}

//////////////////////////////Compare//////////////////////////////////////////////
// 全局變數來存儲當前圖表實例
let chartInstance = null;

async function fetchStockWithExchangeSuffix(stockCode, apiKey) {
    const searchUrl = `${BASE_URL}search-symbol?query=${stockCode}`;

    try {
        const response = await fetch(searchUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Filter results ending with .TW or .TWO
        const filteredData = data.filter(item => item.symbol.endsWith('.TW') || item.symbol.endsWith('.TWO'));

        if (filteredData.length > 0) {
            const match = filteredData.find(item => item.symbol.split('.')[0] === stockCode);
            return match ? match.symbol : null;
        } else {
            return null;
        }
    } catch (error) {
        console.error('Error fetching stock exchange:', error);
        return null;
    }
}

async function fetchStockWithExchangeSuffixUS(stockCode, apiKey) {
    const searchUrl = `${BASE_URL}search-symbol?query=${stockCode.toUpperCase()}`;
    try {
        const response = await fetch(searchUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log('API Response:', data); // 確認 API 回傳數據格式

        // 實現更靈活的匹配邏輯
        const match = data.find(item =>
            item.symbol.split('.')[0] === stockCode.toUpperCase() ||
            item.symbol === stockCode.toUpperCase()
        );

        if (!match) {
            console.warn(`No exact match found for ${stockCode}. Returning input symbol.`);
            return stockCode.toUpperCase(); // 後備選項
        }

        return match.symbol;
    } catch (error) {
        console.error('Error fetching US stock exchange:', error);
        return null; // 若發生錯誤，返回 null
    }
}

async function fetchStockWithExchangeSuffixGlobal(stockCode, apiKey) {
    const searchUrl = `${BASE_URL}search-symbol?query=${stockCode}`;

    try {
        const response = await fetch(searchUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // 1. 台股判斷 (純數字，例如 "2330")
        if (/^\d+$/.test(stockCode)) {
            const filteredData = data.filter(item => item.symbol.endsWith('.TW') || item.symbol.endsWith('.TWO'));
            const match = filteredData.find(item => item.symbol.split('.')[0] === stockCode);
            return match ? match.symbol : `${stockCode}.TW`; // 預設為 .TW
        }

        // 2. 美股判斷 (純字母，如 "AAPL", "TSLA")
        if (/^[A-Z]+$/.test(stockCode)) {
            const match = data.find(item => item.symbol === stockCode);
            return match ? match.symbol : stockCode; // 預設直接返回輸入的代碼
        }

        // 3. 歐股判斷 (帶有 `.`，例如 "SAP.DE", "AIR.PA")
        if (stockCode.includes('.')) {
            const filteredData = data.filter(item =>
                item.symbol.toUpperCase() === stockCode.toUpperCase() ||
                (item.exchange && item.exchange.toLowerCase().includes('euronext')) ||
                (item.exchange && item.exchange.toLowerCase().includes('xetra')) // XETRA (德國)
            );

            const match = filteredData.find(item => item.symbol.toUpperCase() === stockCode.toUpperCase());
            return match ? match.symbol : stockCode; // 預設返回輸入的代碼
        }

        // 4. 其他市場的處理 (如香港 `HKEX`)
        const match = data.find(item => item.symbol.includes(stockCode));
        return match ? match.symbol : null;

    } catch (error) {
        console.error('Error fetching global stock exchange:', error);
        return null;
    }
}

async function fetchStockWithExchangeSuffixEU(stockCode, apiKey) {
    const searchUrl = `${BASE_URL}search-symbol?query=${stockCode}`;

    try {
        const response = await fetch(searchUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // 過濾歐股相關數據，確保 item.exchange 存在並進行匹配
        const filteredData = data.filter(item =>
            item.symbol.toUpperCase() === stockCode.toUpperCase() || // 精確匹配完整代碼（如 MC.PA）
            (item.exchange && item.exchange.toLowerCase().includes('euronext')) // 匹配 EURONEXT
        );

        // 嘗試精確匹配輸入的股票代碼
        const match = filteredData.find(item => item.symbol.toUpperCase() === stockCode.toUpperCase());

        // 返回匹配的完整代碼，若無匹配則返回 null
        return match ? match.symbol : null;
    } catch (error) {
        console.error('Error fetching European stock exchange:', error);
        return null;
    }
}

async function fetchMarginData(stockSymbol, apiKey, type) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // Filter and map data based on type
        return data.map(item => ({
            date: item.date,
            margin: type === 'grossMargin' ? (item.grossProfit / item.revenue) * 100 :
                type === 'operatingMargin' ? (item.operatingIncome / item.revenue) * 100 :
                    type === 'netProfitMargin' ? (item.netIncome / item.revenue) * 100 : null
        })).filter(item => item.margin !== null).reverse();
    } catch (error) {
        console.error(`Error fetching ${type} data:`, error);
        return [];
    }
}

async function fetchEPSData(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        console.log("Fetched EPS Data:", data);  // 調試輸出 EPS 數據

        // 確保 EPS 數據非空且格式正確
        return data.map(item => ({
            date: item.date,
            eps: item.eps !== null && item.eps !== undefined ? item.eps : null  // 處理空值情況
        })).filter(item => item.eps !== null).reverse();  // 只返回非空的 EPS 並倒序排列
    } catch (error) {
        console.error('Error fetching EPS data:', error);
        return [];
    }
}

async function fetchROEData(stockSymbol, apiKey) {
    const incomeStatementUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;
    const balanceSheetUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        // 並行請求獲取收入報表和資產負債表數據
        const [incomeResponse, balanceResponse] = await Promise.all([
            fetch(incomeStatementUrl),
            fetch(balanceSheetUrl),
        ]);

        const incomeData = await incomeResponse.json();
        const balanceData = await balanceResponse.json();

        // 檢查是否獲取到有效數據
        if (!incomeData || !incomeData.length || !balanceData || !balanceData.length) {
            throw new Error('Missing financial data');
        }

        const incomeStatements = incomeData;
        const balanceSheets = balanceData;

        // 計算 ROE
        const roeData = balanceSheets.map((balanceSheet, index) => {
            const equity = parseFloat(balanceSheet.totalEquity);
            if (isNaN(equity) || equity === 0) return null;

            // 確保有足夠的數據來計算前四季 net income
            const recentIncomes = incomeStatements.slice(index, index + 4);
            if (recentIncomes.length < 4) return null;

            const totalNetIncome = recentIncomes.reduce((sum, income) => {
                const netIncome = parseFloat(income.netIncome);
                return sum + (isNaN(netIncome) ? 0 : netIncome);
            }, 0);

            const roe = (totalNetIncome / equity) * 100;
            return {
                date: balanceSheet.date,
                margin: parseFloat(roe.toFixed(2)), // 保留兩位小數
            };
        });

        // 過濾掉無效數據並反轉結果
        return roeData.filter(item => item !== null).reverse();
    } catch (error) {
        console.error('Error fetching ROE data:', error);
        return [];
    }
}

async function fetchOperatingMarginGrowthRate(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        const growthRates = data.map((item, index, array) => {
            if (index === array.length - 1) return null;  // 最後一筆數據無法計算成長率
            const currentMargin = item.operatingIncome / item.revenue;
            const prevMargin = array[index + 1].operatingIncome / array[index + 1].revenue;
            const growthRate = ((currentMargin - prevMargin) / prevMargin) * 100;
            return {
                date: item.date,
                margin: growthRate
            };
        }).filter(item => item !== null).reverse();

        return growthRates;
    } catch (error) {
        console.error('Error fetching operating margin growth rate data:', error);
        return [];
    }
}

async function fetchStockPriceData(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}historical-price-eod/full?symbol=${stockSymbol}&from=2010-01-01`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        return data.historical.map(item => ({
            date: item.date,
            price: item.close
        })).reverse();
    } catch (error) {
        console.error('Error fetching stock price data:', error);
        return [];
    }
}

async function fetchRevenueGrowthRate(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        const growthRates = data.map((item, index, array) => {
            if (index === array.length - 1) return null; // 最後一筆數據無法計算成長率
            const currentRevenue = item.revenue;
            const prevRevenue = array[index + 1].revenue;
            const growthRate = ((currentRevenue - prevRevenue) / prevRevenue) * 100;
            return {
                date: item.date,
                margin: growthRate
            };
        }).filter(item => item !== null).reverse();

        return growthRates;
    } catch (error) {
        console.error('Error fetching revenue growth rate data:', error);
        return [];
    }
}

async function fetchExternalROEData(stockSymbol, apiKey) {
    try {
        // 獲取 EPS 資料
        const epsData = await fetchEPSData(stockSymbol, apiKey);
        const stockPriceData = await fetchStockPriceData(stockSymbol, apiKey);

        // 將 EPS 和股價資料結合來計算外部 ROE（近四季 EPS 累計 / 股價）
        const externalROEData = stockPriceData.map(priceItem => {
            const priceDate = new Date(priceItem.date);

            const pastEPSData = epsData.filter(epsItem => new Date(epsItem.date) <= priceDate);
            const recentFourEPS = pastEPSData.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
            const totalEPS = recentFourEPS.reduce((sum, epsItem) => sum + (epsItem.eps || 0), 0);

            if (totalEPS > 0) {
                const externalROE = (totalEPS / priceItem.price) * 100;  // 外部 ROE 計算
                console.log(`Stock Price Date: ${priceItem.date}, Total EPS: ${totalEPS}, Stock Price: ${priceItem.price}, External ROE: ${externalROE}`);
                return {
                    date: priceItem.date,
                    margin: externalROE
                };
            } else {
                console.log(`Not enough EPS data for stock price date: ${priceItem.date}`);
                return null;  // 若找不到足夠的 EPS 資料，則返回 null
            }
        }).filter(item => item !== null).reverse();  // 移除 null 並且將資料順序反轉（日期由舊到新）

        return externalROEData;
    } catch (error) {
        console.error('Error fetching external ROE data:', error);
        return [];
    }
}

async function fetchPERatioData(stockSymbol, apiKey) {
    try {
        // 並行獲取每日股價資料和 EPS 資料（按季度）
        const epsData = await fetchEPSData(stockSymbol, apiKey);
        const stockPriceData = await fetchStockPriceData(stockSymbol, apiKey);

        // 計算每日的 P/E ratio (股價 / 最近四個季度的 EPS 累加)
        const peData = stockPriceData.map(priceItem => {
            const priceDate = new Date(priceItem.date);

            // 找到股價日期之前最近的四個季度的 EPS 資料
            const pastEPSData = epsData.filter(epsItem => new Date(epsItem.date) <= priceDate);
            const recentFourEPS = pastEPSData.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
            const totalEPS = recentFourEPS.reduce((sum, epsItem) => sum + (epsItem.eps || 0), 0);

            // 如果累加的 totalEPS 為 0，則跳過該日期
            if (totalEPS > 0) {
                const peRatio = priceItem.price / totalEPS;
                console.log(`Stock Price Date: ${priceItem.date}, Total EPS: ${totalEPS}, Stock Price: ${priceItem.price}, PE ratio: ${peRatio}`);
                return {
                    date: priceItem.date,
                    peRatio: parseFloat(peRatio.toFixed(2)) // 使用 peRatio 作為鍵名
                };
            } else {
                console.log(`Not enough EPS data for stock price date: ${priceItem.date}`);
                return null;
            }
        }).filter(item => item !== null).reverse();  // 移除 null 並且將資料順序反轉（日期由舊到新）

        return peData;

    } catch (error) {
        console.error('Error fetching P/E ratio data:', error);
        return [];
    }
}

async function fetchQuarterlyRevenueGrowthRate(stockSymbol, apiKey) {
    // 確保拉取至少40個季度（10年）的數據
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // 確保數據是按照日期順序排列（從舊到新）
        const sortedData = data.sort((a, b) => new Date(a.date) - new Date(b.date));

        // 計算同比成長率，即相同季度之間的成長率 (2024Q1 vs 2023Q1)
        const growthRates = sortedData.map((item, index, array) => {
            // 找到去年同一季度的數據 (index - 4 是去年的同一季度)
            const previousYearSameQuarterIndex = array.findIndex((prevItem, i) => {
                const currentDate = new Date(item.date);
                const prevDate = new Date(prevItem.date);
                return (
                    currentDate.getFullYear() - 1 === prevDate.getFullYear() &&
                    currentDate.getMonth() === prevDate.getMonth()
                );
            });

            if (previousYearSameQuarterIndex !== -1) {
                const currentRevenue = item.revenue;
                const previousRevenue = array[previousYearSameQuarterIndex].revenue;
                const growthRate = ((currentRevenue - previousRevenue) / previousRevenue) * 100;
                return {
                    date: item.date,
                    margin: growthRate
                };
            }
            return null; // 如果沒有對應的前一年同季度，返回 null
        }).filter(item => item !== null);  // 移除 null 的項目

        return growthRates;
    } catch (error) {
        console.error('Error fetching quarterly revenue growth rate data:', error);
        return [];
    }
}

async function fetchGrossMarginYoY(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // 確保數據按照季度日期從舊到新排序
        const sortedData = data.sort((a, b) => new Date(a.date) - new Date(b.date));

        console.log("Sorted data:", sortedData);  // 檢查排序後的數據

        // 按季度計算毛利同比變化 = (今年Qx毛利 - 去年Qx毛利) / 去年Qx毛利
        const grossProfitYoY = sortedData.map((item, index, array) => {
            // 查找去年的同一季度，通常 index - 4 是去年同一季度的數據
            if (index < 4) return null;  // 如果當前數據在前四筆，無法計算同比

            const currentGrossProfit = item.grossProfit;  // 當前季度的毛利總額
            const previousGrossProfit = array[index - 4].grossProfit;  // 去年同一季度的毛利總額

            if (previousGrossProfit === 0) return null;  // 避免除以0

            const growthRate = ((currentGrossProfit - previousGrossProfit) / previousGrossProfit) * 100;  // 計算同比變化

            return {
                date: item.date.split('T')[0],  // 去除時間部分，保留日期
                grossProfitYoY: growthRate
            };
        }).filter(item => item !== null).reverse();  // 移除無法計算的數據並反轉順序（由舊到新）

        console.log("Processed data:", grossProfitYoY);  // 檢查處理後的結果

        return grossProfitYoY;
    } catch (error) {
        console.error('Error fetching gross profit YoY data:', error);
        return [];
    }
}

async function fetchOperatingMarginYoY(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // 確保數據按照季度日期從舊到新排序
        const sortedData = data.sort((a, b) => new Date(a.date) - new Date(b.date));

        console.log("Sorted data:", sortedData);  // 檢查排序後的數據

        // 按季度計算營業利潤率 YoY，營業利潤率 = (營業收入 / 營收) * 100
        const operatingMarginYoY = sortedData.map((item, index, array) => {
            // 查找去年的同一季度，通常 index - 4 是去年同一季度的數據
            if (index < 4) return null;  // 如果當前數據在前四筆，無法計算同比

            const currentOperatingMargin = item.operatingIncome;  // 當前季度的營業收入
            const previousOperatingMargin = array[index - 4].operatingIncome;  // 去年同一季度的營業收入

            if (previousOperatingMargin === 0) return null;  // 避免除以0

            const growthRate = ((currentOperatingMargin - previousOperatingMargin) / previousOperatingMargin) * 100;  // 計算同比變化

            return {
                date: item.date.split('T')[0],  // 去除時間部分，保留日期
                operatingMarginYoY: growthRate
            };
        }).filter(item => item !== null).reverse();  // 移除無法計算的數據並反轉順序（由舊到新）

        console.log("Processed data:", operatingMarginYoY);  // 檢查處理後的結果

        return operatingMarginYoY;
    } catch (error) {
        console.error('Error fetching operating margin YoY data:', error);
        return [];
    }
}

async function fetchNetProfitYoY(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // 確保數據按照季度日期從舊到新排序
        const sortedData = data.sort((a, b) => new Date(a.date) - new Date(b.date));

        console.log("Sorted data:", sortedData);  // 檢查排序後的數據

        // 按季度計算淨利潤率 YoY，淨利潤率 = (淨利潤 / 營收) * 100
        const netProfitYoY = sortedData.map((item, index, array) => {
            // 查找去年的同一季度，通常 index - 4 是去年同一季度的數據
            if (index < 4) return null;  // 如果當前數據在前四筆，無法計算同比

            const currentNetProfit = item.netIncome;  // 當前季度的淨利潤
            const previousNetProfit = array[index - 4].netIncome;  // 去年同一季度的淨利潤

            if (previousNetProfit === 0) return null;  // 避免除以0

            const growthRate = ((currentNetProfit - previousNetProfit) / previousNetProfit) * 100;  // 計算同比變化

            return {
                date: item.date.split('T')[0],  // 去除時間部分，保留日期
                netProfitYoY: growthRate
            };
        }).filter(item => item !== null).reverse();  // 移除無法計算的數據並反轉順序（由舊到新）

        console.log("Processed data:", netProfitYoY);  // 檢查處理後的結果

        return netProfitYoY;
    } catch (error) {
        console.error('Error fetching net profit YoY data:', error);
        return [];
    }
}

async function fetchRevenueData(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Map data to include only the date and revenue
        return data.map(item => ({
            date: item.date,
            revenue: item.revenue
        })).filter(item => item.revenue !== null).reverse(); // Reverse to show data from oldest to newest

    } catch (error) {
        console.error('Error fetching revenue data:', error);
        return [];
    }
}

async function fetchCostOfRevenueData(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();

        return data.map(item => ({
            date: item.date,
            revenue: item.costOfRevenue !== null && item.costOfRevenue !== undefined ? item.costOfRevenue : null
        })).filter(item => item.revenue !== null).reverse(); // 只返回非空的 Cost of Revenue 並倒序排列
    } catch (error) {
        console.error('Error fetching cost of revenue data:', error);
        return [];
    }
}

async function fetchOperatingExpensesData(stockSymbol, apiKey) {
    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();

        return data.map(item => ({
            date: item.date,
            revenue: item.operatingExpenses !== null && item.operatingExpenses !== undefined ? item.operatingExpenses : null
        })).filter(item => item.revenue !== null).reverse(); // 只返回非空的 Operating Expenses 並倒序排列
    } catch (error) {
        console.error('Error fetching operating expenses data:', error);
        return [];
    }
}

async function fetchOperatingIncomeData(stockSymbol, apiKey) {
    try {
        const response = await fetch(`${BASE_URL}income-statement?symbol=${stockSymbol}&period=quarter&limit=40`);
        if (!response.ok) {
            throw new Error(`Failed to fetch operating income data for ${stockSymbol}`);
        }
        const data = await response.json();

        // Filter and format data for the past 10 years (40 quarters)
        const operatingIncomeData = data
            .slice(0, 40) // Limit to the most recent 40 quarters
            .map(item => ({
                date: item.date,
                operatingIncome: item.operatingIncome
            }));

        return operatingIncomeData;
    } catch (error) {
        console.error('Error fetching operating income data:', error);
        throw error;
    }
}

async function displayChart(type) {
    const isCompareTW = currentSectionId === 'compare-tw';
    const isCompareUS = currentSectionId === 'compare-us';
    const isCompareEU = currentSectionId === 'compare-eu';

    const stockInputs = isCompareTW
        ? ['stock1-tw', 'stock2-tw', 'stock3-tw', 'stock4-tw', 'stock5-tw']
        : isCompareUS
            ? ['stock1-us', 'stock2-us', 'stock3-us', 'stock4-us', 'stock5-us']
            : isCompareEU
                ? ['stock1-eu', 'stock2-eu', 'stock3-eu', 'stock4-eu', 'stock5-eu']
                : ['stock1', 'stock2', 'stock3', 'stock4', 'stock5'];

    const stocks = stockInputs
        .map(id => {
            const input = document.getElementById(id);
            return input ? input.value.trim() : null;
        })
        .filter(stock => stock); // 過濾空的股票輸入

    if (stocks.length === 0) {
        alert('Please enter at least one stock symbol.');
        return;
    }

    const apiKey = API_KEY;
    const loadingElement = document.getElementById('loading');

    try {
        loadingElement.style.display = 'block';

        // 動態選擇對應的 fetch 函式
        const fetchStockSuffixFunction = isCompareTW
            ? fetchStockWithExchangeSuffix // 台股處理 .TW/.TWO
            : isCompareUS
                ? fetchStockWithExchangeSuffixUS // 美股特定處理
                : isCompareEU
                    ? fetchStockWithExchangeSuffixEU // 歐股特定處理
                    : fetchStockWithExchangeSuffixGlobal; // 全球邏輯

        // 使用 Promise.all 獲取每支股票的完整代碼
        const fullStockSymbols = await Promise.all(
            stocks.map(stock => fetchStockSuffixFunction(stock, apiKey))
        );

        // 檢查是否有未成功獲取的股票代碼
        if (fullStockSymbols.includes(null)) {
            alert('Unable to determine stock exchange for one or more symbols.');
            return;
        }

        // 加載所有數據並處理
        const dataSets = [];
        const labels = [];

        for (let i = 0; i < fullStockSymbols.length; i++) {
            const fullStockSymbol = fullStockSymbols[i];
            let data;

            switch (type) {
                case 'peRatio':
                    data = await fetchPERatioData(fullStockSymbol, apiKey);
                    break;
                case 'grossMargin':
                case 'operatingMargin':
                case 'netProfitMargin':
                    data = await fetchMarginData(fullStockSymbol, apiKey, type);
                    break;
                case 'eps':
                    data = await fetchEPSData(fullStockSymbol, apiKey);
                    break;
                case 'roe':
                    data = await fetchROEData(fullStockSymbol, apiKey);
                    break;
                case 'operatingMarginGrowthRate':
                    data = await fetchOperatingMarginGrowthRate(fullStockSymbol, apiKey);
                    break;
                case 'stockPrice':
                    data = await fetchStockPriceData(fullStockSymbol, apiKey);
                    break;
                case 'revenueGrowthRate':
                    data = await fetchRevenueGrowthRate(fullStockSymbol, apiKey);
                    break;
                case 'externalROE':
                    data = await fetchExternalROEData(fullStockSymbol, apiKey);
                    break;
                case 'quarterlyRevenueGrowthRate':
                    data = await fetchQuarterlyRevenueGrowthRate(fullStockSymbol, apiKey);
                    break;
                case 'grossMarginYoY':
                    data = await fetchGrossMarginYoY(fullStockSymbol, apiKey);
                    break;
                case 'operatingMarginYoY':
                    data = await fetchOperatingMarginYoY(fullStockSymbol, apiKey);
                    break;
                case 'netProfitYoY':
                    data = await fetchNetProfitYoY(fullStockSymbol, apiKey);
                    break;
                case 'revenue':
                    data = await fetchRevenueData(fullStockSymbol, apiKey);
                    break;
                case 'costOfRevenue':
                    data = await fetchCostOfRevenueData(fullStockSymbol, apiKey);
                    break;
                case 'operatingExpenses':
                    data = await fetchOperatingExpensesData(fullStockSymbol, apiKey);
                    break;
                case 'operatingIncome':
                    data = await fetchOperatingIncomeData(fullStockSymbol, apiKey);
                    break;
                default:
                    throw new Error('Invalid chart type');
            }

            if (!data || data.length === 0) {
                console.warn(`No data found for ${fullStockSymbol}`);
                continue;
            }

            dataSets.push(data);
            labels.push(
                `${fullStockSymbol} ${type
                    .charAt(0)
                    .toUpperCase() + type.slice(1).replace(/([A-Z])/g, ' $1').trim()}`
            );
        }

        if (dataSets.length === 0) {
            alert('No data available for the selected stocks.');
            return;
        }

        drawChart(labels, dataSets, type);
    } catch (error) {
        console.error('Error fetching data:', error);
        alert('There was an error retrieving stock data.');
    } finally {
        loadingElement.style.display = 'none';
    }
}

function drawChart(labels, dataSets, type) {
    const ctx = document.getElementById('grossMarginChart').getContext('2d');

    if (chartInstance) {
        chartInstance.destroy();
    }

    const allDates = [...new Set(dataSets.flatMap(data => data.map(item => item.date.split('T')[0])))]
        .sort((a, b) => new Date(a) - new Date(b));

    // 格式化日期成「YYYY Qx」格式，例如 "2024 Q1"
    function formatDateToQuarter(dateStr) {
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const quarter = Math.floor(date.getMonth() / 3) + 1;
        return `${year} Q${quarter}`;
    }

    const formattedDates = allDates.map(formatDateToQuarter);

    const formattedDataSets = dataSets.map((data, index) => {
        const formattedData = allDates.map(date => {
            const entry = data.find(item => item.date.split('T')[0] === date);
            if (!entry) return null;

            switch (type) {
                case 'grossMarginYoY': return entry.grossProfitYoY ?? null;
                case 'operatingMarginYoY': return entry.operatingMarginYoY ?? null;
                case 'netProfitYoY': return entry.netProfitYoY ?? null;
                case 'eps': return entry.eps ?? null;
                case 'revenue': return entry.revenue ?? null;
                case 'costOfRevenue': return entry.revenue ?? null;
                case 'operatingExpenses': return entry.revenue ?? null;
                case 'grossMargin': return entry.margin ?? null;
                case 'operatingMargin': return entry.margin ?? null;
                case 'netProfitMargin': return entry.margin ?? null;
                case 'roe': return entry.margin ?? null;
                case 'externalROE': return entry.margin ?? null;
                case 'revenueGrowthRate': return entry.margin ?? null;
                case 'quarterlyRevenueGrowthRate': return entry.margin ?? null;
                case 'operatingIncome': return entry.operatingIncome ?? null;
                case 'stockPrice': return entry.price ?? null;
                case 'peRatio': return entry.peRatio ?? null;
                default: return null;
            }
        });

        const colors = [
            'rgba(255, 140, 0, 1)',    // 橙色 (Orange)
            'rgba(0, 206, 209, 1)',    // 淺藍綠 (DarkTurquoise)
            'rgba(138, 43, 226, 1)',   // 螢光紫色 (BlueViolet)
            'rgba(255, 215, 0, 1)',    // 金黃色 (Gold)
            'rgba(30, 144, 255, 1)',   // 深藍 (DodgerBlue)
            'rgba(0, 255, 127, 1)'     // 螢光綠 (SpringGreen)
        ];

        return {
            label: labels[index],
            data: formattedData,
            borderColor: colors[index % colors.length],
            backgroundColor: colors[index % colors.length].replace('1)', '0.7)'),
            spanGaps: true,
            fill: false
        };
    });

    // 計算最大值和最小值
    const allValues = formattedDataSets.flatMap(set => set.data).filter(value => value !== null);
    const maxValue = Math.max(...allValues);
    const minValue = Math.min(...allValues);

    const chartType = ['eps', 'revenue', 'costOfRevenue', 'operatingExpenses', 'operatingIncome'].includes(type) ? 'bar' : 'line';

    const chartData = {
        labels: formattedDates,  // 使用格式化後的「YYYY Qx」
        datasets: formattedDataSets
    };

    chartInstance = new Chart(ctx, {
        type: chartType,
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            aspectRatio: 2,
            scales: {
                x: {
                    type: 'category', // 使用類別型 x 軸，不要用時間
                    ticks: {
                        autoSkip: true,  // 自動跳過部分標籤
                        maxTicksLimit: 10, // 限制最多顯示 10 個標籤，避免擁擠
                    },
                    stacked: false
                },
                y: {
                    beginAtZero: true,
                    suggestedMin: minValue * 0.8,
                    suggestedMax: maxValue * 1.2,
                    ticks: {
                        callback: function (value) {
                            if (type === 'stockPrice') {
                                return '$' + value.toFixed(2);
                            } else if (type === 'peRatio') {
                                return value.toFixed(2);
                            }
                            return ['eps', 'revenue', 'costOfRevenue', 'operatingExpenses', 'operatingIncome'].includes(type)
                                ? value.toLocaleString()
                                : value.toFixed(2) + '%';
                        }
                    },
                    stacked: false
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            const rawValue = tooltipItem.raw;
                            if (rawValue !== null) {
                                if (type === 'stockPrice') return '$' + rawValue.toFixed(2);
                                else if (type === 'peRatio') return rawValue.toFixed(2);
                                return rawValue.toLocaleString();
                            }
                            return 'No data';
                        }
                    }
                }
            },
            elements: {
                bar: {
                    barThickness: 50,
                    maxBarThickness: 50,
                    barPercentage: 0.9,
                    categoryPercentage: 1.0
                }
            }
        }
    });
}
//////////////////////////////Profile//////////////////////////////////////////////
///123///
function fetchCompanyProfile(stockSymbol) {
    const apiUrl = `${BASE_URL}profile?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error(`Profile API ${response.status}`);
            return response.json();
        })
        .then(data => displayCompanyProfile(data, document.getElementById('companyProfileContainer')))
        .catch(error => {
            console.error('Error fetching company profile:', error);
            displayCompanyProfile([], document.getElementById('companyProfileContainer'));
        });
}

function fetchJPCompanyProfile(stockSymbol) {
    const apiKey = API_KEY; // 這裡填入你的API密鑰
    const apiUrl = `${BASE_URL}profile?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayCompanyProfile(data, document.getElementById('companyProfileContainerJP')))
        .catch(error => console.error('Error fetching data:', error));
}

function fetchTWCompanyProfile(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}profile?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayCompanyProfile(data, document.getElementById('companyProfileContainerTW')))
        .catch(error => console.error('Error fetching data:', error));
}

function fetchEUCompanyProfile(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}profile?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayCompanyProfile(data, document.getElementById('companyProfileContainerEU')))
        .catch(error => console.error('Error fetching data:', error));
}

function fetchKRCompanyProfile(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}profile?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayCompanyProfile(data, document.getElementById('companyProfileContainerKR')))
        .catch(error => console.error('Error fetching data:', error));
}

function fetchHKCompanyProfile(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}profile?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayCompanyProfile(data, document.getElementById('companyProfileContainerHK')))
        .catch(error => console.error('Error fetching data:', error));
}

function fetchCNCompanyProfile(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}profile?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayCompanyProfile(data, document.getElementById('companyProfileContainerCN')))
        .catch(error => console.error('Error fetching data:', error));
}

function displayCompanyProfile(data, container) {
    if (!data || !Array.isArray(data) || data.length === 0) {
        container.innerHTML = '<div class="market-card-placeholder"><span>!</span><div><strong>找不到公司資訊</strong><small>請確認股票代碼後重新查詢</small></div></div>';
        return;
    }

    const company = data[0];
    const safeText = value => String(value ?? '').replace(/[&<>'"]/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[char]);
    const website = /^https?:\/\//i.test(company.website || '') ? company.website : '';
    const companyName = safeText(company.companyName || company.name || company.symbol || 'Unknown Company');
    const symbol = safeText(company.symbol || '—');
    const exchange = safeText(company.exchangeShortName || company.exchange || 'U.S. Market');
    const sector = safeText(company.sector || 'Sector N/A');
    const industry = safeText(company.industry || 'Industry N/A');
    const country = safeText(company.country || 'US');
    const logo = /^https?:\/\//i.test(company.image || '') ? company.image : '';

    container.innerHTML = `
        <div class="market-company-head">
            <div class="market-company-identity">
                ${logo ? `<img class="market-company-logo" src="${safeText(logo)}" alt="${companyName} logo" loading="lazy">` : ''}
                <div>
                    <span class="market-company-symbol">${symbol}</span>
                    <h3 title="${companyName}">${companyName}</h3>
                    <p>${exchange} · ${country}</p>
                </div>
            </div>
            ${website ? `<a class="market-company-link" href="${safeText(website)}" target="_blank" rel="noopener noreferrer">官方網站 ↗</a>` : ''}
        </div>
        <div class="market-company-tags">
            <span>${sector}</span>
            <span>${industry}</span>
            ${company.ceo ? `<span>CEO · ${safeText(company.ceo)}</span>` : ''}
        </div>`;
}
//////////////////////////////Price//////////////////////////////////////////////
function fetchCompanyPrice(stockSymbol) {
    const apiUrl = `${BASE_URL}quote?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error(`Quote API ${response.status}`);
            return response.json();
        })
        .then(data => {
            const priceContainer = document.getElementById('PriceContainer');
            if (data && data.length > 0) {
                displayCompanyPrice(data[0], priceContainer);  // Pass the first item in the array to the display function
            } else {
                priceContainer.innerHTML = '<p>No data found.</p>';
            }
        })
        .catch(error => {
            console.error('Error fetching company price:', error);
            displayCompanyPrice(null, document.getElementById('PriceContainer'));
        });
}

function fetchJPCompanyPrice(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}quote?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const priceContainerJP = document.getElementById('PriceContainerJP');
            if (data && data.length > 0) {
                displayCompanyPrice(data[0], priceContainerJP);  // 传递数组中的第一个项目给 displayCompanyPrice 函数
            } else {
                priceContainerJP.innerHTML = '<p>No data found.</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function fetchTWCompanyPrice(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}quote?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const priceContainerTW = document.getElementById('PriceContainerTW');
            if (data && data.length > 0) {
                displayCompanyPrice(data[0], priceContainerTW);  // 传递数组中的第一个项目给 displayCompanyPrice 函数
            } else {
                priceContainerTW.innerHTML = '<p>No data found.</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function fetchEUCompanyPrice(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}quote?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const priceContainerEU = document.getElementById('PriceContainerEU');
            if (data && data.length > 0) {
                displayCompanyPrice(data[0], priceContainerEU);  // 传递数组中的第一个项目给 displayCompanyPrice 函数
            } else {
                priceContainerEU.innerHTML = '<p>No data found.</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function fetchKRCompanyPrice(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}quote?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const priceContainerKR = document.getElementById('PriceContainerKR');
            if (data && data.length > 0) {
                displayCompanyPrice(data[0], priceContainerKR);  // 传递数组中的第一个项目给 displayCompanyPrice 函数
            } else {
                priceContainerKR.innerHTML = '<p>No data found.</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function fetchHKCompanyPrice(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}quote?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const priceContainerHK = document.getElementById('PriceContainerHK');
            if (data && data.length > 0) {
                displayCompanyPrice(data[0], priceContainerHK);  // 传递数组中的第一个项目给 displayCompanyPrice 函数
            } else {
                priceContainerHK.innerHTML = '<p>No data found.</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function fetchCNCompanyPrice(stockSymbol) {
    const apiKey = API_KEY;
    const apiUrl = `${BASE_URL}quote?symbol=${stockSymbol}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const priceContainerCN = document.getElementById('PriceContainerCN');
            if (data && data.length > 0) {
                displayCompanyPrice(data[0], priceContainerCN);  // 传递数组中的第一个项目给 displayCompanyPrice 函数
            } else {
                priceContainerCN.innerHTML = '<p>No data found.</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

function displayCompanyPrice(data, container) {
    if (!data || typeof data !== 'object') {
        container.innerHTML = '<div class="market-card-placeholder"><span>!</span><div><strong>找不到報價</strong><small>市場資料暫時無法取得</small></div></div>';
        return;
    }

    const number = (value, digits = 2) => {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed.toLocaleString('en-US', { maximumFractionDigits: digits }) : '—';
    };
    const compact = value => {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 }).format(parsed) : '—';
    };
    const price = Number(data.price);
    const change = Number(data.change);
    const changePct = Number(data.changePercentage ?? data.changesPercentage);
    const directionClass = change >= 0 ? 'positive' : 'negative';
    const sign = change >= 0 ? '+' : '';

    container.innerHTML = `
        <div class="market-price-head">
            <div><span class="market-eyebrow">MARKET SNAPSHOT</span><h3>${data.symbol || '即時報價'}</h3></div>
            <p>${data.exchange || data.exchangeShortName || 'USD'}</p>
        </div>
        <div class="market-price-value">
            ${Number.isFinite(price) ? '$' + number(price) : '—'}
            ${Number.isFinite(change) ? `<span class="market-price-change ${directionClass}">${sign}${number(change)} (${sign}${number(changePct)}%)</span>` : ''}
        </div>
        <div class="market-stat-grid">
            <div><small>今日高點</small><strong>$${number(data.dayHigh)}</strong></div>
            <div><small>今日低點</small><strong>$${number(data.dayLow)}</strong></div>
            <div><small>成交量</small><strong>${compact(data.volume)}</strong></div>
            <div><small>52 週高點</small><strong>$${number(data.yearHigh)}</strong></div>
            <div><small>52 週低點</small><strong>$${number(data.yearLow)}</strong></div>
            <div><small>市值</small><strong>${compact(data.marketCap)}</strong></div>
        </div>`;
}

/////////////////////////////財務收入 Income Statement////////////////////////////////////////
let chartSync = {};

/**
 * 創建一個功能完整、採用專業配色且圖例顯示正確的技術分析圖表。
 * @param {Array} priceHistory - 歷史價格數據 (OHLCV)，已按日期升序排列。
 * @param {Array} ma5History - 5日均線數據，已按日期升序排列。
 * @param {Array} ma10History - 10日均線數據，已按日期升序排列。
 * @param {string} chartId - 圖表 canvas 元素的 ID。
 */

let incomeStatementChartInstances = {}; // 使用對象來存儲不同國家的圖表實例

let peBandChartInstances = {};

let technicalAnalysisChartInstances = {};

function financialStatementLimit(period, yearRange) {
    if (yearRange === 'all') return period === 'quarter' ? 160 : 40;
    const years = Number.parseInt(yearRange, 10);
    if (!Number.isFinite(years) || years <= 0) return period === 'quarter' ? 24 : 6;
    // 多取一個比較基期，確保最舊一期仍可計算年增率。
    return period === 'quarter' ? (years * 4) + 4 : years + 1;
}

function normalizeFinancialStatementEntry(entry) {
    const normalized = {
        ...entry,
        fillingDate: entry.fillingDate ?? entry.filingDate,
        epsdiluted: entry.epsdiluted ?? entry.epsDiluted,
        othertotalStockholdersEquity: entry.othertotalStockholdersEquity ?? entry.otherTotalStockholdersEquity,
        totalLiabilitiesAndStockholdersEquity: entry.totalLiabilitiesAndStockholdersEquity ?? entry.totalLiabilitiesAndTotalEquity,
        commonStockIssued: entry.commonStockIssued ?? entry.commonStockIssuance,
        dividendsPaid: entry.dividendsPaid ?? entry.commonDividendsPaid ?? entry.netDividendsPaid,
        otherInvestingActivites: entry.otherInvestingActivites ?? entry.otherInvestingActivities,
        netCashUsedForInvestingActivites: entry.netCashUsedForInvestingActivites ?? entry.netCashProvidedByInvestingActivities,
        otherFinancingActivites: entry.otherFinancingActivites ?? entry.otherFinancingActivities,
        netCashUsedProvidedByFinancingActivities: entry.netCashUsedProvidedByFinancingActivities ?? entry.netCashProvidedByFinancingActivities
    };
    const revenue = Number(normalized.revenue);
    const ratio = value => Number.isFinite(revenue) && revenue !== 0 && Number.isFinite(Number(value))
        ? Number(value) / revenue
        : null;
    normalized.grossProfitRatio = normalized.grossProfitRatio ?? ratio(normalized.grossProfit);
    normalized.ebitdaratio = normalized.ebitdaratio ?? normalized.ebitdaRatio ?? ratio(normalized.ebitda);
    normalized.operatingIncomeRatio = normalized.operatingIncomeRatio ?? ratio(normalized.operatingIncome);
    normalized.incomeBeforeTaxRatio = normalized.incomeBeforeTaxRatio ?? ratio(normalized.incomeBeforeTax);
    normalized.netIncomeRatio = normalized.netIncomeRatio ?? ratio(normalized.netIncome);
    return normalized;
}

function selectFinancialPeriods(data, period, yearRange) {
    const sorted = (Array.isArray(data) ? data : [])
        .filter(entry => entry && entry.date && !Number.isNaN(new Date(entry.date).getTime()))
        .map(normalizeFinancialStatementEntry)
        .slice()
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    if (yearRange === 'all') return sorted;
    const years = Number.parseInt(yearRange, 10);
    const count = period === 'quarter' ? years * 4 : years;
    return Number.isFinite(count) && count > 0 ? sorted.slice(0, count) : sorted;
}

function financialPeriodLabel(entry, period) {
    if (!entry) return 'Latest period';
    const fiscalPeriod = period === 'quarter' ? (entry.period || 'Quarter') : 'FY';
    return `${entry.calendarYear || ''} ${fiscalPeriod}`.trim();
}

function financialMetricValue(value, options = {}) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return '—';
    const number = Number(value);
    if (options.percent) return `${number.toFixed(1)}%`;
    if (options.decimal) return number.toLocaleString('en-US', { maximumFractionDigits: 2 });
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2
    }).format(number);
}

function financialSnapshotMarkup(entry, period, metrics) {
    return `
        <section class="financial-snapshot" aria-label="Latest ${period} snapshot">
            <div class="financial-snapshot-heading">
                <span>Latest reported period</span>
                <strong>${financialPeriodLabel(entry, period)}</strong>
                <small>${entry?.date || 'Date unavailable'} · ${entry?.reportedCurrency || 'Currency unavailable'}</small>
            </div>
            <div class="financial-snapshot-metrics">
                ${metrics.map(metric => `
                    <div class="financial-snapshot-metric">
                        <span>${metric.label}</span>
                        <strong>${financialMetricValue(metric.value, metric.options)}</strong>
                    </div>
                `).join('')}
            </div>
        </section>`;
}

const FINANCIAL_PERIOD_RELOADERS = {
    period: 'fetchIncomeStatement', period_2: 'fetchBalanceSheet', period_3: 'fetchCashflow',
    periodJP: 'fetchJPIncomeStatement', periodJP_2: 'fetchJPBalanceSheet', periodJP_3: 'fetchJPCashflow',
    periodTW: 'fetchTWIncomeStatement', periodTW_2: 'fetchTWBalanceSheet', periodTW_3: 'fetchTWCashflow',
    periodEU: 'fetchEUIncomeStatement', period_2EU: 'fetchEUBalanceSheet', period_3EU: 'fetchEUCashflow',
    periodKR: 'fetchKRIncomeStatement', period_2KR: 'fetchKRBalanceSheet', period_3KR: 'fetchKRCashflow',
    periodHK: 'fetchHKIncomeStatement', period_2HK: 'fetchHKBalanceSheet', period_3HK: 'fetchHKCashflow',
    periodCN: 'fetchCNIncomeStatement', period_2CN: 'fetchCNBalanceSheet', period_3CN: 'fetchCNCashflow'
};

document.addEventListener('change', event => {
    const reloaderName = FINANCIAL_PERIOD_RELOADERS[event.target?.id];
    if (reloaderName && typeof window[reloaderName] === 'function') window[reloaderName]();
});

function fetchIncomeStatement() {
    const stockSymbol = fetchStock();
    const period = document.getElementById('period').value;
    const yearRange = document.getElementById('yearRange').value;
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    // === 傳入美股的圖表 ID 'technicalAnalysisChart' ===
    fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainer', 'incomeStatementChart', 'operatingChart', period, yearRange, 'technicalAnalysisChart');
}

// function fetchIncomeStatement() {
//     const stockSymbol = fetchStock();
//     const period = document.getElementById('period').value;
//     const yearRange = document.getElementById('yearRange').value; // 我們仍然需要讀取這個值
//     const apiKey = API_KEY; // 請替換為你的實際 API 密鑰
//
//     if (!stockSymbol) {
//         alert('Please enter a stock symbol.');
//         return;
//     }
//
//     // --- 主要修改區域 ---
//     let limit;
//     const years = parseInt(yearRange);
//
//     if (yearRange === 'all') {
//         // 對於 'all'，我們可以請求一個足夠大的數字，例如 120。
//         // 這相當於 30 年的季度數據或 120 年的年度數據，對大多數公司來說等於全部。
//         limit = 120;
//     } else {
//         // 如果選擇的是季度報告，則 limit 是 年份 * 4
//         // 如果選擇的是年度報告，則 limit 就是 年份
//         limit = (period === 'quarter') ? (years * 4) : years;
//     }
//
//     // 建立新版的 API URL
//     const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${limit}`;
//     // --- 修改結束 ---
//
//     // 呼叫 fetchData_IncomeStatement 的部分保持不變
//     fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainer', 'incomeStatementChart', 'operatingChart', period, yearRange);
// }

function fetchJPIncomeStatement() {
    const stockSymbol = fetchJPStock();
    const period = document.getElementById('periodJP').value;
    const yearRange = document.getElementById('yearRangeJP').value;
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainerJP', 'incomeStatementChartJP', 'operatingChartJP', period, yearRange, 'technicalAnalysisChartJP');
}

async function fetchTWIncomeStatement() {
    const stockSymbol = await fetchTWStock();
    const period = document.getElementById('periodTW').value;
    const yearRange = document.getElementById('yearRangeTW').value;
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    // === 傳入一個新的、專屬於台股的圖表 ID 'technicalAnalysisChartTW' ===
    fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainerTW', 'incomeStatementChartTW', 'operatingChartTW', period, yearRange, 'technicalAnalysisChartTW');
}

function fetchEUIncomeStatement() {
    const stockSymbol = fetchEUStock();
    const period = document.getElementById('periodEU').value;
    const yearRange = document.getElementById('yearRangeEU').value;  // 使用對應的年份範圍選擇器
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainerEU', 'incomeStatementChartEU', 'operatingChartEU', period, yearRange, 'technicalAnalysisChartEU');
}

function fetchKRIncomeStatement() {
    const stockSymbol = fetchKRStock();
    const period = document.getElementById('periodKR').value;
    const yearRange = document.getElementById('yearRangeKR').value;
    const apiKey = API_KEY;

    // 定義基礎 chartId，以便重用
    const chartId = 'incomeStatementChartKR';
    const operatingChartId = 'operatingChartKR';

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainerKR', chartId, operatingChartId, period, yearRange, 'technicalAnalysisChartKR');
}

function fetchHKIncomeStatement() {
    const stockSymbol = fetchHKStock();
    const period = document.getElementById('periodHK').value;
    const yearRange = document.getElementById('yearRangeHK').value;  // 使用對應的年份範圍選擇器
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainerHK', 'incomeStatementChartHK', 'operatingChartHK', period, yearRange, 'technicalAnalysisChartHK');
}

function fetchCNIncomeStatement() {
    const stockSymbol = fetchCNStock();
    const period = document.getElementById('periodCN').value;
    const yearRange = document.getElementById('yearRangeCN').value;  // 使用對應的年份範圍選擇器
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}income-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_IncomeStatement(apiUrl, displayIncomeStatement, 'incomeStatementContainerCN', 'incomeStatementChartCN', 'operatingChartCN', period, yearRange, 'technicalAnalysisChartCN');
}

function fetchPEBandData(priceApiUrl, epsApiUrl, chartId) {
    Promise.all([fetch(priceApiUrl), fetch(epsApiUrl)])
        .then(responses => Promise.all(responses.map(response => response.json())))
        .then(([priceData, epsData]) => {
            console.log("Price Data (Expected 10 years):", priceData);
            console.log("EPS Data (Expected 10 years of quarterly data):", epsData);

            if (priceData.historical && Array.isArray(epsData)) {
                const peData = calculatePEData(priceData.historical, epsData);
                if (peData && peData.length > 0) {
                    displayPEBandChart(peData, chartId);
                } else {
                    console.error("No P/E data available.");
                }
            } else {
                console.error("Invalid data from price or EPS API");
            }
        })
        .catch(error => {
            console.error('Error fetching PE Band data:', error);
        });
}

/**
 * 獲取所有技術分析數據，包括：歷史價格(OHLCV)、5日均線(MA5)、10日均線(MA10)。
 * @param {string} stockSymbol - 股票代碼。
 * @param {string} chartId - 圖表 canvas 元素的 ID。
 * @param {string} yearRange - 使用者選擇的時間範圍。
 */
async function fetchTechnicalAnalysisData(stockSymbol, chartId, yearRange) {
    const apiKey = API_KEY; // 您的 API 金鑰

    // 計算 API 請求所需的起訖日期 (與之前相同)
    const toDate = new Date();
    const fromDate = new Date();
    const years = parseInt(yearRange);

    if (yearRange === 'all') {
        fromDate.setFullYear(fromDate.getFullYear() - 20);
    } else if (!isNaN(years)) {
        fromDate.setFullYear(fromDate.getFullYear() - years);
    } else {
        fromDate.setFullYear(fromDate.getFullYear() - 5);
    }

    const formatDate = (date) => {
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    };

    const fromDateString = formatDate(fromDate);
    const toDateString = formatDate(toDate);

    // --- ✨ 核心修改：準備三個 API 的 URL ---
    const priceApiUrl = `${BASE_URL}historical-price-eod/full?symbol=${stockSymbol}&from=${fromDateString}&to=${toDateString}`;
    // 簡單移動平均線 (Simple Moving Average, SMA)
    const ma5ApiUrl = `${BASE_URL}technical-indicators/sma?symbol=${stockSymbol}&periodLength=5&timeframe=1day&from=${fromDateString}&to=${toDateString}`;
    const ma10ApiUrl = `${BASE_URL}technical-indicators/sma?symbol=${stockSymbol}&periodLength=10&timeframe=1day&from=${fromDateString}&to=${toDateString}`;

    console.log("Fetching Price Data from:", priceApiUrl);
    console.log("Fetching MA5 Data from:", ma5ApiUrl);
    console.log("Fetching MA10 Data from:", ma10ApiUrl);

    try {
        // --- ✨ 核心修改：使用 Promise.all 並行獲取所有數據 ---
        const responses = await Promise.all([
            fetch(priceApiUrl),
            fetch(ma5ApiUrl),
            fetch(ma10ApiUrl)
        ]);

        // 檢查是否有任何請求失敗
        for (const response of responses) {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        }

        const [priceData, ma5Data, ma10Data] = await Promise.all(responses.map(res => res.json()));

        const chartCanvas = document.getElementById(chartId);
        if (!chartCanvas) {
            console.error(`Canvas with ID ${chartId} not found.`);
            return;
        }

        if (priceData && priceData.historical && priceData.historical.length > 0) {
            // ✨ 核心修改：將所有獲取到的數據傳遞給圖表創建函式
            // 注意：API 返回的數據都是從新到舊，我們需要反轉它們
            createTechnicalAnalysisChart(
                priceData.historical.reverse(),
                ma5Data.reverse(),
                ma10Data.reverse(),
                chartId
            );
        } else {
            console.error('No historical price data found for this symbol.');
            const container = chartCanvas.parentElement;
            container.innerHTML = `<p>No technical analysis data available for "${stockSymbol}" in the selected range.</p>`;
        }

    } catch (error) {
        console.error('Error fetching technical analysis data:', error);
        const canvas = document.getElementById(chartId);
        if (canvas?.parentElement) {
            canvas.parentElement.classList.add('chart-panel-unavailable');
            canvas.parentElement.insertAdjacentHTML('beforeend', '<p class="chart-unavailable-message">Technical data is unavailable for this symbol or market.</p>');
            canvas.style.display = 'none';
        }
    }
}

/**
 * =========================================================================
 * 主要函式：創建包含「即時同步導航器」的技術分析圖表
 * (此為最終版本，請用它完全取代您現有的 createTechnicalAnalysisChart 函式)
 * =========================================================================
 * @param {Array} priceHistory - 歷史價格數據 (OHLCV)，已按日期升序排列。
 * @param {Array} ma5History - 5日均線數據，已按日期升序排列。
 * @param {Array} ma10History - 10日均線數據，已按日期升序排列。
 * @param {string} chartId - 主圖表 canvas 元素的 ID。
 */
function createTechnicalAnalysisChart(priceHistory, ma5History, ma10History, chartId) {
    const ctx = document.getElementById(chartId).getContext('2d');
    const navigatorId = `${chartId}_nav`; // 導航圖的 canvas ID

    // 1. 徹底清理舊的圖表實例，防止記憶體洩漏
    if (technicalAnalysisChartInstances[chartId]) {
        technicalAnalysisChartInstances[chartId].destroy();
    }
    if (technicalAnalysisChartInstances[navigatorId]) {
        technicalAnalysisChartInstances[navigatorId].destroy();
    }

    // 2. 數據準備
    const upColor = 'rgba(16, 185, 129, 1)';
    const downColor = 'rgba(239, 68, 68, 1)';
    const ma5Color = 'rgba(255, 255, 255, 1)';
    const ma10Color = 'rgba(250, 204, 21, 1)';
    const volumeOrangeColor = 'rgba(251, 146, 60, 0.6)';

    const candlestickData = priceHistory.map(entry => ({ x: new Date(entry.date).valueOf(), o: entry.open, h: entry.high, l: entry.low, c: entry.close }));
    const volumeData = priceHistory.map(entry => ({ x: new Date(entry.date).valueOf(), y: entry.volume }));
    const ma5LineData = (ma5History && Array.isArray(ma5History)) ? ma5History.map(entry => ({ x: new Date(entry.date).valueOf(), y: entry.sma })) : [];
    const ma10LineData = (ma10History && Array.isArray(ma10History)) ? ma10History.map(entry => ({ x: new Date(entry.date).valueOf(), y: entry.sma })) : [];

    // 邊界與邊距計算
    const firstDataPointX = candlestickData[0]?.x;
    const lastDataPointX = candlestickData[candlestickData.length - 1]?.x;
    const PADDING_DAYS = 30;
    const padding = PADDING_DAYS * 24 * 60 * 60 * 1000;

    // 3. 創建主圖表 (Main Chart)
    const mainChart = new Chart(ctx, {
        type: 'candlestick',
        data: {
            datasets: [
                { label: 'OHLC', data: candlestickData, yAxisID: 'yPrice', color: { up: upColor, down: downColor, unchanged: '#999' }, order: 0 },
                { type: 'line', label: 'MA 5', data: ma5LineData, borderColor: ma5Color, borderWidth: 2, pointRadius: 0, yAxisID: 'yPrice', order: 1 },
                { type: 'line', label: 'MA 10', data: ma10LineData, borderColor: ma10Color, borderWidth: 2, pointRadius: 0, yAxisID: 'yPrice', order: 1 },
                { type: 'bar', label: 'Volume', data: volumeData, yAxisID: 'yVolume', backgroundColor: volumeOrangeColor, order: 2 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            parsing: false,
            scales: {
                x: {
                    type: 'time',
                    time: { unit: 'day', tooltipFormat: 'yyyy-MM-dd' },
                    title: { display: false },
                    ticks: { source: 'auto' }
                },
                yPrice: { type: 'linear', position: 'left', title: { display: true, text: 'Stock Price' } },
                yVolume: { type: 'linear', position: 'right', title: { display: true, text: 'Volume' }, grid: { drawOnChartArea: false } }
            },
            plugins: {
                legend: {
                    labels: {
                        generateLabels: function(chart) {
                            const defaultLabels = Chart.defaults.plugins.legend.labels.generateLabels(chart);
                            defaultLabels.forEach(label => {
                                if (label.text === 'OHLC') {
                                    label.fillStyle = upColor;
                                    label.strokeStyle = downColor;
                                    label.lineWidth = 1;
                                }
                                if (label.text === 'Volume') {
                                    label.fillStyle = 'rgba(251, 146, 60, 1)';
                                }
                            });
                            return defaultLabels;
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            const datasetLabel = context.dataset.label || '';
                            const datapoint = context.raw;

                            if (context.dataset.type === 'candlestick') {
                                return `${datasetLabel}: O:${datapoint.o.toFixed(2)} H:${datapoint.h.toFixed(2)} L:${datapoint.l.toFixed(2)} C:${datapoint.c.toFixed(2)}`;
                            }
                            else if (typeof datapoint.y === 'number') {
                                if (datasetLabel.toLowerCase().includes('volume')) {
                                    return `${datasetLabel}: ${datapoint.y.toLocaleString()}`;
                                }
                                return `${datasetLabel}: ${datapoint.y.toFixed(2)}`;
                            }
                            return `${datasetLabel}: N/A`;
                        }
                    }
                },
                decimation: {
                    enabled: true,
                    algorithm: 'lttb',
                    samples: 100,
                },
                // ✨ [最終更新]：新增 onPan 和 onZoom 事件以實現即時同步 ✨
                zoom: {
                    pan: {
                        enabled: true,
                        mode: 'x',
                        modifierKey: 'shift',
                        onPan: ({chart}) => { // 在平移的每一刻都更新導航器
                            const navigator = chartSync[chart.id]?.navigator;
                            if (navigator) updateNavigator(chart, navigator);
                        }
                    },
                    zoom: {
                        wheel: { enabled: true, modifierKey: 'ctrl', speed: 0.08 },
                        pinch: { enabled: true },
                        mode: 'x',
                        onZoom: ({chart}) => { // 在縮放的每一刻都更新導航器
                            const navigator = chartSync[chart.id]?.navigator;
                            if (navigator) updateNavigator(chart, navigator);
                        }
                    },
                    limits: {
                        x: {
                            min: firstDataPointX ? firstDataPointX - padding : undefined,
                            max: lastDataPointX ? lastDataPointX + padding : undefined,
                            minRange: 60 * 60 * 1000 * 24 * 30
                        },
                    },
                    onPanComplete: ({chart}) => { // 保留 onComplete 以防萬一
                        const navigator = chartSync[chart.id]?.navigator;
                        if (navigator) updateNavigator(chart, navigator);
                    },
                    onZoomComplete: ({chart}) => {
                        const navigator = chartSync[chart.id]?.navigator;
                        if (navigator) updateNavigator(chart, navigator);
                    }
                },
            }
        }
    });

    // 4. 創建導航圖
    const navigatorChart = createNavigatorChart(navigatorId, priceHistory);

    // 5. 儲存圖表實例並建立同步關聯
    technicalAnalysisChartInstances[chartId] = mainChart;
    technicalAnalysisChartInstances[navigatorId] = navigatorChart;
    chartSync[chartId] = { main: mainChart, navigator: navigatorChart };

    // 6. 初始化導航圖
    updateNavigator(mainChart, navigatorChart);

    // 7. 為導航圖添加拖曳功能
    addNavigatorDragHandlers(navigatorChart, mainChart);
}

/**
 * ✨ 新增：創建導航器圖表
 * @param {string} canvasId - 導航圖 canvas 的 ID
 * @param {Array} priceHistory - 完整的歷史價格數據
 */
function createNavigatorChart(canvasId, priceHistory) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    const closePriceData = priceHistory.map(p => ({ x: new Date(p.date).valueOf(), y: p.close }));

    const navigatorChart = new Chart(ctx, {
        type: 'line',
        data: {
            datasets: [{
                label: 'Price',
                data: closePriceData,
                borderColor: 'rgba(150, 150, 150, 1)',
                backgroundColor: 'rgba(200, 200, 200, 0.3)',
                borderWidth: 1,
                pointRadius: 0,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false, // 允許高度變形
            scales: {
                x: {
                    type: 'time',
                    ticks: { display: false }, // 隱藏 X 軸刻度
                    grid: { display: false }
                },
                y: {
                    ticks: { display: false }, // 隱藏 Y 軸刻度
                    grid: { display: false }
                }
            },
            plugins: {
                legend: { display: false }, // 隱藏圖例
                tooltip: { enabled: false }, // 禁用提示
                // ✨ 使用 annotation 插件來繪製選擇框
                annotation: {
                    annotations: {
                        rangeBox: {
                            type: 'box',
                            xMin: closePriceData[0].x,
                            xMax: closePriceData[closePriceData.length - 1].x,
                            backgroundColor: 'rgba(135, 206, 250, 0.3)', // 淡藍色半透明
                            borderColor: 'rgba(0, 123, 255, 0.7)',
                            borderWidth: 1,
                        }
                    }
                }
            }
        }
    });
    return navigatorChart;
}

/**
 * ✨ 新增：更新導航圖上的選擇框位置
 * @param {Chart} mainChart - 主圖表實例
 * @param {Chart} navigatorChart - 導航圖表實例
 */
function updateNavigator(mainChart, navigatorChart) {
    if (!mainChart || !navigatorChart) return;

    // 獲取主圖表當前可見的 X 軸範圍
    const { min, max } = mainChart.scales.x;

    // 更新導航圖上 annotation 的範圍
    navigatorChart.options.plugins.annotation.annotations.rangeBox.xMin = min;
    navigatorChart.options.plugins.annotation.annotations.rangeBox.xMax = max;

    // 更新導航圖使其重繪
    navigatorChart.update('none');
}

/**
 * ✨ 新增：為導航圖添加拖曳平移的功能
 * @param {Chart} navigatorChart
 * @param {Chart} mainChart
 */
function addNavigatorDragHandlers(navigatorChart, mainChart) {
    const canvas = navigatorChart.canvas;
    let isDragging = false;
    let dragStartX = null;
    let initialMin = null;
    let initialMax = null;

    canvas.onmousedown = (e) => {
        const rangeBox = navigatorChart.getElementsAtEventForMode(e, 'nearest', { intersect: true }, true)[0];
        const annotation = navigatorChart.options.plugins.annotation.annotations.rangeBox;
        const mouseX = e.offsetX;

        // 判斷滑鼠是否點在選擇框內
        const boxLeft = navigatorChart.scales.x.getPixelForValue(annotation.xMin);
        const boxRight = navigatorChart.scales.x.getPixelForValue(annotation.xMax);

        if (mouseX >= boxLeft && mouseX <= boxRight) {
            isDragging = true;
            dragStartX = mouseX;
            initialMin = mainChart.scales.x.min;
            initialMax = mainChart.scales.x.max;
        }
    };

    canvas.onmousemove = (e) => {
        if (!isDragging) return;

        const mouseX = e.offsetX;
        const dx = mouseX - dragStartX; // 滑鼠移動的像素距離

        // 將像素距離轉換為時間單位的距離
        const timePerPixel = (navigatorChart.scales.x.max - navigatorChart.scales.x.min) / navigatorChart.width;
        const timeDelta = dx * timePerPixel;

        // 計算新的主圖表範圍
        const newMin = initialMin + timeDelta;
        const newMax = initialMax + timeDelta;

        // 更新主圖表
        mainChart.options.scales.x.min = newMin;
        mainChart.options.scales.x.max = newMax;
        mainChart.update('none');

        // 同步更新導航圖
        updateNavigator(mainChart, navigatorChart);
    };

    window.onmouseup = () => { // 監聽 window 的 mouseup，防止滑鼠移出 canvas 後事件失效
        if(isDragging) {
            isDragging = false;
            dragStartX = null;
            initialMin = null;
            initialMax = null;
        }
    };

    canvas.style.cursor = 'grab'; // 改變滑鼠指標樣式
}


function calculatePEData(priceData, epsData) {
    const orderedPrices = (Array.isArray(priceData) ? priceData : []).slice().sort((a, b) => new Date(a.date) - new Date(b.date));
    const orderedEps = (Array.isArray(epsData) ? epsData : []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    const peData = orderedPrices.map(priceEntry => {
        const date = priceEntry.date;
        const priceDate = new Date(date);

        // 尋找過去四季的 EPS 數據，將其累加起來
        const cumulativeEPS = orderedEps.reduce((acc, epsEntry) => {
            const epsDate = new Date(epsEntry.date);
            if (epsDate <= priceDate && acc.count < 4) {
                const eps = Number(epsEntry.epsdiluted ?? epsEntry.eps);
                if (!Number.isFinite(eps)) return acc;
                acc.total += eps;
                acc.count += 1;
            }
            return acc;
        }, { total: 0, count: 0 });

        // 確保有對應的 EPS 數據，並計算本益比
        if (cumulativeEPS.count === 4 && cumulativeEPS.total > 0) {
            const splitAdjustedPrice = Number(priceEntry.adjClose ?? priceEntry.adjustedClose ?? priceEntry.close);
            if (!Number.isFinite(splitAdjustedPrice)) return null;
            const peRatio = splitAdjustedPrice / cumulativeEPS.total;
            return {
                date: date,
                peRatio: peRatio,
            };
        }
        return null;
    }).filter(entry => entry !== null); // 過濾掉沒有對應 EPS 的數據

    return peData;
}

function resetState(chartId, containerId) {
    if (incomeStatementChartInstances[chartId]) {
        incomeStatementChartInstances[chartId].destroy();
        delete incomeStatementChartInstances[chartId];
    }

    // 清除容器的內容，防止殘留狀態
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '';
    }
}

function fetchData_IncomeStatement(apiUrl, callback, containerId, chartId, operatingChartId, period, yearRange,techChartId) {
    const container = document.getElementById(containerId);

    // 重置状态和清理容器
    resetState(chartId, containerId);

    container.innerHTML = '<p>Loading...</p>';

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            if (!Array.isArray(data) || data.length === 0) {
                container.innerHTML = '<p>No data found for this symbol.</p>';
                return;
            }

            // 使用传入的 yearRange 参数，并调用 updateDisplayedYears
            updateDisplayedYears(data, container, chartId, operatingChartId, period, yearRange,techChartId);

            // 调用 displayIncomeStatement 并传入所有需要的参数
            // callback(data, container, chartId, operatingChartId, period, yearRange,techChartId);
        })
        .catch(error => {
            console.error('Error fetching data: ', error);
            container.innerHTML = '<p>Error loading data. Please check the console for more details.</p>';
        });
}

function displayIncomeStatement(data, container, chartId, operatingChartId, period, yearRange,techChartId) {
    // 表格固定由新到舊；圖表稍後使用獨立副本由舊到新，避免排序互相污染。
    const filteredDataForTable = selectFinancialPeriods(data, period, yearRange);

    if (!filteredDataForTable || !Array.isArray(filteredDataForTable) || filteredDataForTable.length === 0) {
        container.innerHTML = '<p>Data not available.</p>';
        const expandButton = document.getElementById('expandButton_Income');
        if (expandButton) expandButton.style.display = 'none';
        const collapseButton = document.getElementById('collapseButton_Income');
        if (collapseButton) collapseButton.style.display = 'none';
        return;
    }

    const byFiscalPeriod = new Map(
        filteredDataForTable.map(entry => [`${entry.calendarYear}|${entry.period || 'FY'}`, entry])
    );
    filteredDataForTable.forEach((entry, index) => {
        const comparison = period === 'quarter'
            ? byFiscalPeriod.get(`${Number(entry.calendarYear) - 1}|${entry.period}`)
            : filteredDataForTable[index + 1];
        const revenue = Number(entry.revenue);
        const previousRevenue = Number(comparison?.revenue);
        entry.growthRate = Number.isFinite(revenue) && Number.isFinite(previousRevenue) && previousRevenue !== 0
            ? Number((((revenue - previousRevenue) / Math.abs(previousRevenue)) * 100).toFixed(2))
            : null;
    });
    const filteredDataForChart = filteredDataForTable.slice().sort((a, b) => new Date(a.date) - new Date(b.date));

    let rows = {
        date: ['Date'],
        symbol: ['Symbol'],
        reportedCurrency: ['Reported Currency'],
        cik: ['CIK'],
        fillingDate: ['Filling Date'],
        calendarYear: ['Calendar Year'],
        period: ['Period'],
        revenue: ['Revenue'],
        costOfRevenue: ['Cost of Revenue'],
        grossProfit: ['Gross Profit'],
        grossProfitRatio: ['Gross Profit Ratio'],
        researchAndDevelopmentExpenses: ['Research and Development Expenses'],
        generalAndAdministrativeExpenses: ['General and Administrative Expenses'],
        sellingAndMarketingExpenses: ['Selling and Marketing Expenses'],
        sellingGeneralAndAdministrativeExpenses: ['Selling, General and Administrative Expenses'],
        otherExpenses: ['Other Expenses'],
        operatingExpenses: ['Operating Expenses'],
        costAndExpenses: ['Cost and Expenses'],
        interestIncome: ['Interest Income'],
        interestExpense: ['Interest Expense'],
        depreciationAndAmortization: ['Depreciation and Amortization'],
        ebitda: ['EBITDA'],
        ebitdaratio: ['EBITDA Ratio'],
        operatingIncome: ['Operating Income'],
        operatingIncomeRatio: ['Operating Income Ratio'],
        totalOtherIncomeExpensesNet: ['Total Other Income Expenses Net'],
        incomeBeforeTax: ['Income Before Tax'],
        incomeBeforeTaxRatio: ['Income Before Tax Ratio'],
        incomeTaxExpense: ['Income Tax Expense'],
        netIncome: ['Net Income'],
        netIncomeRatio: ['Net Income Ratio'],
        eps: ['EPS'],
        epsdiluted: ['EPS Diluted'],
        weightedAverageShsOut: ['Weighted Average Shares Outstanding'],
        weightedAverageShsOutDil: ['Weighted Average Shares Outstanding Diluted'],
        link: ['SEC Link'],
        finalLink: ['10K Link'],
        growthRate: [period === 'annual' ? 'YoY Growth' : 'YoY Growth']
    };

    // 填充行數據；第一個資料欄即為最新季度。
    filteredDataForTable.forEach((entry) => {
        rows.date.push(entry.date || 'N/A');
        rows.symbol.push(entry.symbol || 'N/A');
        rows.reportedCurrency.push(entry.reportedCurrency || 'N/A');
        rows.cik.push(entry.cik || 'N/A');
        rows.fillingDate.push(entry.fillingDate || 'N/A');
        rows.calendarYear.push(entry.calendarYear || 'N/A');
        rows.period.push(entry.period || 'N/A');
        rows.revenue.push(formatNumber(entry.revenue));
        rows.costOfRevenue.push(formatNumber(entry.costOfRevenue));
        rows.grossProfit.push(formatNumber(entry.grossProfit));
        rows.grossProfitRatio.push(entry.grossProfitRatio != null && Number.isFinite(Number(entry.grossProfitRatio)) ? (Number(entry.grossProfitRatio) * 100).toFixed(2) + '%' : 'N/A');
        rows.researchAndDevelopmentExpenses.push(formatNumber(entry.researchAndDevelopmentExpenses));
        rows.generalAndAdministrativeExpenses.push(formatNumber(entry.generalAndAdministrativeExpenses));
        rows.sellingAndMarketingExpenses.push(formatNumber(entry.sellingAndMarketingExpenses));
        rows.sellingGeneralAndAdministrativeExpenses.push(formatNumber(entry.sellingGeneralAndAdministrativeExpenses));
        rows.otherExpenses.push(formatNumber(entry.otherExpenses));
        rows.operatingExpenses.push(formatNumber(entry.operatingExpenses));
        rows.costAndExpenses.push(formatNumber(entry.costAndExpenses));
        rows.interestIncome.push(formatNumber(entry.interestIncome));
        rows.interestExpense.push(formatNumber(entry.interestExpense));
        rows.depreciationAndAmortization.push(formatNumber(entry.depreciationAndAmortization));
        rows.ebitda.push(formatNumber(entry.ebitda));
        rows.ebitdaratio.push(entry.ebitdaratio != null && Number.isFinite(Number(entry.ebitdaratio)) ? (Number(entry.ebitdaratio) * 100).toFixed(2) + '%' : 'N/A');
        rows.operatingIncome.push(formatNumber(entry.operatingIncome));
        rows.operatingIncomeRatio.push(entry.operatingIncomeRatio != null && Number.isFinite(Number(entry.operatingIncomeRatio)) ? (Number(entry.operatingIncomeRatio) * 100).toFixed(2) + '%' : 'N/A');
        rows.totalOtherIncomeExpensesNet.push(formatNumber(entry.totalOtherIncomeExpensesNet));
        rows.incomeBeforeTax.push(formatNumber(entry.incomeBeforeTax));
        rows.incomeBeforeTaxRatio.push(entry.incomeBeforeTaxRatio != null && Number.isFinite(Number(entry.incomeBeforeTaxRatio)) ? (Number(entry.incomeBeforeTaxRatio) * 100).toFixed(2) + '%' : 'N/A');
        rows.incomeTaxExpense.push(formatNumber(entry.incomeTaxExpense));
        rows.netIncome.push(formatNumber(entry.netIncome));
        rows.netIncomeRatio.push(entry.netIncomeRatio != null && Number.isFinite(Number(entry.netIncomeRatio)) ? (Number(entry.netIncomeRatio) * 100).toFixed(2) + '%' : 'N/A');
        rows.eps.push(entry.eps ?? 'N/A');
        rows.epsdiluted.push(entry.epsdiluted ?? 'N/A');
        rows.weightedAverageShsOut.push(formatNumber(entry.weightedAverageShsOut));
        rows.weightedAverageShsOutDil.push(formatNumber(entry.weightedAverageShsOutDil));
        rows.link.push(entry.link ? `<a class="styled-link" href="${entry.link}" target="_blank">Link</a>` : 'N/A');
        rows.finalLink.push(entry.finalLink ? `<a class="styled-link" href="${entry.finalLink}" target="_blank">Final Link</a>` : 'N/A');

        rows.growthRate.push(entry.growthRate === null ? 'N/A' : `${entry.growthRate.toFixed(2)}%`);
    });

    // let tableHtml = `
    // <div style="display: flex; overflow-x: auto;">
    //     <div class="fixed-header-column">
    //         <table class="financial-table">
    //             ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th></tr>`).join('')}
    //         </table>
    //     </div>
    //     <div class="scroll-right" style="overflow-x: auto;">
    //         <table class="financial-table">
    //             ${Object.keys(rows).map(key => `<tr>${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}
    //         </table>
    //     </div>
    // </div>
    // `;

    let tableHtml = `
    <div class="table-scroll-wrapper">
        <table class="financial-table">
            <tbody>
                ${Object.keys(rows).map(key => `
                    <tr>
                        <th>${rows[key][0]}</th>  <!-- 第一欄是 th 標題儲存格 -->
                        ${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')} <!-- 後面是 td 數據儲存格 -->
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>
    `;

    const downloadButtonId = `downloadBtn_${chartId}`;
    const peBandCanvasId = `peBandChart_${chartId}`;
    const latest = filteredDataForTable[0];
    const snapshotHtml = financialSnapshotMarkup(latest, period, [
        { label: 'Revenue', value: latest.revenue },
        { label: 'Gross Profit', value: latest.grossProfit },
        { label: 'Net Income', value: latest.netIncome },
        { label: 'Diluted EPS', value: latest.epsdiluted, options: { decimal: true } },
        { label: 'Gross Margin', value: latest.grossProfitRatio == null ? null : Number(latest.grossProfitRatio) * 100, options: { percent: true } },
        { label: 'Revenue YoY', value: latest.growthRate, options: { percent: true } }
    ]);
    const technicalPanelHtml = techChartId ? `
        <div class="chart-panel chart-panel-wide" id="technicalAnalysisContainer_${techChartId}">
            <div class="panel-header">
                <div><h2>Technical Analysis</h2><p>Candlestick price, volume, MA5 and MA10</p></div>
                <div class="chart-view-controls"><span class="chart-gesture-hint"><b>圖表操作</b><span class="desktop-chart-hint"><kbd>Ctrl</kbd>＋滾輪縮放 <i>·</i> <kbd>Shift</kbd>＋拖曳平移</span><span class="touch-chart-hint">雙指縮放與拖曳</span></span><button id="resetZoomBtn_Tech_${techChartId}">重設視圖</button></div>
            </div>
            <canvas id="${techChartId}"></canvas>
            <div class="navigator-container"><canvas id="${techChartId}_nav"></canvas></div>
        </div>` : '';

    // --- 修改後的 HTML 結構 ---
    container.innerHTML = `
        <!-- 1. 新增一個主報告容器 -->
        <div class="financial-report-section">
    
            <div class="report-header">
                <div><strong>${period === 'quarter' ? 'Quarterly' : 'Annual'} income statement</strong><span>Latest period appears first; swipe horizontally for history.</span></div>
                <button id="${downloadButtonId}">Download Excel</button>
            </div>

            ${snapshotHtml}
    
            <!-- 2. 為表格和每個圖表都套用 .chart-panel class -->
            <div class="chart-panel">
                <div class="scroll-container-x" id="${chartId}ScrollContainer">
                    <div id="${chartId}Container">
                        ${tableHtml}
                    </div>
                </div>
            </div>
    
            <div class="financial-chart-grid">
            <div class="chart-panel" id="operatingChartContainer">
                <div class="panel-header">
                    <div><h2>Operating Performance</h2><p>Revenue, cost structure and operating income with YoY growth</p></div>
                    <div class="chart-view-controls"><span class="chart-gesture-hint"><b>圖表操作</b><span class="desktop-chart-hint"><kbd>Ctrl</kbd>＋滾輪縮放 <i>·</i> <kbd>Shift</kbd>＋拖曳平移</span><span class="touch-chart-hint">雙指縮放與拖曳</span></span><button id="resetZoomBtn_Operating_${operatingChartId}">重設視圖</button></div>
                </div>
                <canvas id="${operatingChartId}"></canvas>
            </div>
    
            <div class="chart-panel" id="chartContainer">
                <div class="panel-header">
                    <div><h2>Profitability & Growth</h2><p>Diluted EPS, gross, operating and net margins</p></div>
                    <div class="chart-view-controls"><span class="chart-gesture-hint"><b>圖表操作</b><span class="desktop-chart-hint"><kbd>Ctrl</kbd>＋滾輪縮放 <i>·</i> <kbd>Shift</kbd>＋拖曳平移</span><span class="touch-chart-hint">雙指縮放與拖曳</span></span><button id="resetZoomBtn_Income_${chartId}">重設視圖</button></div>
                </div>
                <canvas id="${chartId}"></canvas>
            </div>
            </div>
    
            <div class="chart-panel" id="peBandContainer">
                <div class="panel-header">
                    <div><h2>P/E Ratio History</h2><p>Five-year daily trailing P/E · dashed line shows the historical average</p></div>
                    <div class="chart-view-controls"><span class="chart-gesture-hint"><b>圖表操作</b><span class="desktop-chart-hint"><kbd>Ctrl</kbd>＋滾輪縮放 <i>·</i> <kbd>Shift</kbd>＋拖曳平移</span><span class="touch-chart-hint">雙指縮放與拖曳</span></span><button id="resetZoomBtn_PEBand_${peBandCanvasId}">重設視圖</button></div>
                </div>
                <div id="${peBandCanvasId}_summary" class="valuation-summary" aria-live="polite"></div>
                <canvas id="${peBandCanvasId}"></canvas>
            </div>

            ${technicalPanelHtml}
    
        </div>
    `;

    // 創建圖表
    createOperatingChart(filteredDataForChart, operatingChartId);
    createIncomeStatementChart(filteredDataForChart, chartId);

    setTimeout(() => {
        const peRangeEnd = new Date();
        const peRangeStart = new Date(peRangeEnd);
        peRangeStart.setFullYear(peRangeStart.getFullYear() - 5);
        const peDate = value => value.toISOString().slice(0, 10);
        fetchPEBandData(
            `${BASE_URL}historical-price-eod/full?symbol=${data[0].symbol}&from=${peDate(peRangeStart)}&to=${peDate(peRangeEnd)}`,
            `${BASE_URL}income-statement?symbol=${data[0].symbol}&limit=40&period=quarter`,
            peBandCanvasId
        );
    }, 500);

    const stockSymbol = data[0].symbol;
    if (techChartId) fetchTechnicalAnalysisData(stockSymbol, techChartId, yearRange);

    // --- 修改後的事件綁定邏輯 ---
    setTimeout(() => {
        // 營運圖表重設按鈕
        const resetBtnOp = document.getElementById(`resetZoomBtn_Operating_${operatingChartId}`);
        if (resetBtnOp) {
            resetBtnOp.onclick = () => {
                if (incomeStatementChartInstances[operatingChartId]) {
                    incomeStatementChartInstances[operatingChartId].resetZoom();
                }
            };
        }

        // 損益圖表重設按鈕
        const resetBtnIncome = document.getElementById(`resetZoomBtn_Income_${chartId}`);
        if (resetBtnIncome) {
            resetBtnIncome.onclick = () => {
                if (incomeStatementChartInstances[chartId]) {
                    incomeStatementChartInstances[chartId].resetZoom();
                }
            };
        }

        // PE河流圖重設按鈕
        const resetBtnPE = document.getElementById(`resetZoomBtn_PEBand_${peBandCanvasId}`);
        if (resetBtnPE) {
            resetBtnPE.onclick = () => {
                if (peBandChartInstances[peBandCanvasId]) {
                    peBandChartInstances[peBandCanvasId].resetZoom();
                }
            };
        }

        // 技術分析圖重設按鈕
        const resetBtnTech = document.getElementById(`resetZoomBtn_Tech_${techChartId}`);
        if (resetBtnTech) {
            resetBtnTech.onclick = () => {
                // 從物件中找到對應的圖表實例
                if (technicalAnalysisChartInstances[techChartId]) {
                    technicalAnalysisChartInstances[techChartId].resetZoom();
                }
            };
        }
    }, 500);

    const expandButton = document.getElementById('expandButton_Income');
    if (expandButton) expandButton.style.display = 'inline';

    bindDownloadButton(rows, data[0].symbol, downloadButtonId);
}

function bindDownloadButton(rows, symbol, buttonId) {
    setTimeout(() => {
        const downloadBtn = document.getElementById(buttonId);
        if (downloadBtn) {
            // 先移除舊的事件綁定
            downloadBtn.onclick = null;

            // 直接使用新的事件處理函數綁定
            downloadBtn.onclick = function() {
                downloadExcel(rows, symbol);
            };
        }
    }, 100);  // 延遲執行以確保 DOM 已完全更新
}
// 下载 Excel 文件的函数
function downloadExcel(rows, symbol) {
    // Check if rows is defined and not empty
    if (!rows || Object.keys(rows).length === 0) {
        alert('No data available for download.');
        return;
    }

    // Convert the rows object to an array format
    const data = Object.keys(rows).map(key => rows[key]);

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(data);

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, "Income Statement");

    // Use the stock symbol to name the file
    XLSX.writeFile(wb, `${symbol}_income_statement.xlsx`);
}

function updateDisplayedYears(data, container, chartId, operatingChartId, period, yearRange, techChartId) { // 1. 新增 techChartId 參數
    if (!data || !Array.isArray(data)) {
        console.error("Data is undefined or not an array");
        return;
    }

    displayIncomeStatement(data, container, chartId, operatingChartId, period, yearRange, techChartId);
}

function compactFinancialAxis(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return value;
    const absolute = Math.abs(number);
    if (absolute >= 1e12) return `${(number / 1e12).toFixed(1)}T`;
    if (absolute >= 1e9) return `${(number / 1e9).toFixed(1)}B`;
    if (absolute >= 1e6) return `${(number / 1e6).toFixed(1)}M`;
    if (absolute >= 1e3) return `${(number / 1e3).toFixed(1)}K`;
    return number.toLocaleString('en-US');
}

function createOperatingChart(data, chartId) {
    const validData = data.slice().sort((a, b) => new Date(a.date) - new Date(b.date));

    // 取得畫布上下文
    const ctx = document.getElementById(chartId).getContext('2d');

    // 如果圖表已經存在，先銷毀，避免重疊
    if (incomeStatementChartInstances[chartId]) {
        incomeStatementChartInstances[chartId].destroy();
    }

    // 創建新的圖表
    incomeStatementChartInstances[chartId] = new Chart(ctx, {
        data: {
            labels: validData.map(entry => entry.date),
            datasets: [
                { type: 'bar', label: 'Revenue', data: validData.map(entry => entry.revenue), borderColor: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, .72)', yAxisID: 'y', order: 1, borderRadius: 3 },
                { type: 'bar', label: 'Cost of Revenue', data: validData.map(entry => entry.costOfRevenue), borderColor: '#64748b', backgroundColor: 'rgba(100, 116, 139, .66)', yAxisID: 'y', order: 1, borderRadius: 3 },
                { type: 'bar', label: 'Operating Expenses', data: validData.map(entry => entry.operatingExpenses), borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, .55)', yAxisID: 'y', order: 1, borderRadius: 3 },
                { type: 'bar', label: 'Operating Income', data: validData.map(entry => entry.operatingIncome), borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, .68)', yAxisID: 'y', order: 1, borderRadius: 3 },
                { type: 'line', label: 'Revenue YoY', data: validData.map(entry => entry.growthRate), borderColor: '#fbbf24', backgroundColor: '#fbbf24', borderWidth: 2.5, pointRadius: 2, pointHoverRadius: 5, pointBackgroundColor: '#fbbf24', yAxisID: 'y1', order: 0, tension: .2 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { title: { display: false }, reverse: false, grid: { display: false } },
                y: { beginAtZero: true, title: { display: true, text: 'Reported value' }, position: 'left', ticks: { callback: compactFinancialAxis }, grid: { color: 'rgba(148, 163, 184, .08)' } },
                y1: { title: { display: true, text: 'YoY growth' }, position: 'right', ticks: { callback: value => `${value}%` }, grid: { drawOnChartArea: false } }
            },
            // --- 修改處：新增縮放/平移插件配置 ---
            plugins: {
                zoom: {
                    pan: { enabled: true, mode: 'x', modifierKey: 'shift' },
                    zoom: { wheel: { enabled: true, modifierKey: 'ctrl', speed: 0.08 }, pinch: { enabled: true }, mode: 'x' },
                    limits: { x: { minRange: 2 } }
                },
                legend: { labels: { usePointStyle: true, boxWidth: 8 } },
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            const value = tooltipItem.raw;
                            if (value !== null) { return tooltipItem.dataset.yAxisID === 'y1' ? `${Number(value).toFixed(2)}%` : Number(value).toLocaleString(); }
                            return 'No data';
                        }
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.8)', titleColor: 'rgba(255, 255, 255, 1)', bodyColor: 'rgba(255, 255, 255, 1)', borderColor: 'rgba(255, 255, 255, 1)', borderWidth: 1
                }
            }
        }
    });
}

function createIncomeStatementChart(data, chartId) {
    const validData = data.slice().sort((a, b) => new Date(a.date) - new Date(b.date));
    const percentOrNull = value => value != null && Number.isFinite(Number(value)) ? Number(value) * 100 : null;

    const ctx = document.getElementById(chartId).getContext('2d');

    if (incomeStatementChartInstances[chartId]) {
        incomeStatementChartInstances[chartId].destroy();
    }

    incomeStatementChartInstances[chartId] = new Chart(ctx, {
        data: {
            labels: validData.map(entry => entry.date),
            datasets: [
                { type: 'bar', label: 'Diluted EPS', data: validData.map(entry => entry.epsdiluted ?? entry.eps), borderColor: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, .68)', yAxisID: 'y', borderRadius: 3 },
                { type: 'line', label: 'Gross Margin', data: validData.map(entry => percentOrNull(entry.grossProfitRatio)), borderColor: '#22c55e', backgroundColor: '#22c55e', yAxisID: 'y1', borderWidth: 2.25, pointRadius: 2, tension: .2 },
                { type: 'line', label: 'Operating Margin', data: validData.map(entry => percentOrNull(entry.operatingIncomeRatio)), borderColor: '#38bdf8', backgroundColor: '#38bdf8', yAxisID: 'y1', borderWidth: 2.25, pointRadius: 2, tension: .2 },
                { type: 'line', label: 'Net Margin', data: validData.map(entry => percentOrNull(entry.netIncomeRatio)), borderColor: '#e2e8f0', backgroundColor: '#e2e8f0', yAxisID: 'y1', borderWidth: 2.25, pointRadius: 2, tension: .2 },
                { type: 'line', label: 'Revenue YoY', data: validData.map(entry => entry.growthRate), borderColor: '#fbbf24', backgroundColor: '#fbbf24', borderDash: [6, 5], yAxisID: 'y1', borderWidth: 2, pointRadius: 1, tension: .2 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { title: { display: false }, reverse: false, grid: { display: false } },
                y: { title: { display: true, text: 'Diluted EPS' }, position: 'left', grid: { color: 'rgba(148, 163, 184, .08)' } },
                y1: { title: { display: true, text: 'Margin / growth' }, position: 'right', ticks: { callback: value => `${value}%` }, grid: { drawOnChartArea: false } }
            },
            // --- 修改處：新增縮放/平移插件配置 ---
            plugins: {
                zoom: {
                    pan: { enabled: true, mode: 'x', modifierKey: 'shift' },
                    zoom: { wheel: { enabled: true, modifierKey: 'ctrl', speed: 0.08 }, pinch: { enabled: true }, mode: 'x' },
                    limits: { x: { minRange: 2 } }
                },
                legend: { labels: { usePointStyle: true, boxWidth: 8 } },
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            const value = tooltipItem.raw;
                            if (value !== null) { return tooltipItem.dataset.yAxisID === 'y1' ? value.toFixed(2) + '%' : Number(value).toFixed(2); }
                            return 'No data';
                        }
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.8)', titleColor: 'rgba(255, 255, 255, 1)', bodyColor: 'rgba(255, 255, 255, 1)', borderColor: 'rgba(255, 255, 255, 1)', borderWidth: 1
                }
            }
        }
    });
}

function displayPEBandChart(peData, chartId) {
    const canvas = document.getElementById(chartId);
    if (!canvas) {
        console.error(`Canvas with ID ${chartId} not found.`);
        return;
    }
    const ctx = canvas.getContext('2d');
    const cleanData = peData
        .map(entry => ({ x: new Date(entry.date), y: Number(entry.peRatio) }))
        .filter(entry => !Number.isNaN(entry.x.valueOf()) && Number.isFinite(entry.y) && entry.y > 0)
        .sort((a, b) => a.x - b.x);
    if (!cleanData.length) return;

    const sortedRatios = cleanData.map(entry => entry.y).sort((a, b) => a - b);
    const quantile = percentile => {
        const position = (sortedRatios.length - 1) * percentile;
        const lower = Math.floor(position);
        const remainder = position - lower;
        return sortedRatios[lower + 1] == null
            ? sortedRatios[lower]
            : sortedRatios[lower] + remainder * (sortedRatios[lower + 1] - sortedRatios[lower]);
    };
    const average = sortedRatios.reduce((total, value) => total + value, 0) / sortedRatios.length;
    const current = cleanData[cleanData.length - 1].y;
    const differenceFromAverage = ((current / average) - 1) * 100;
    const centralLow = quantile(0.05);
    const centralHigh = quantile(0.95);
    const visibleLow = Math.min(centralLow, current, average);
    const visibleHigh = Math.max(centralHigh, current, average);
    const axisPadding = Math.max((visibleHigh - visibleLow) * 0.12, 1);
    const axisMin = Math.max(0, visibleLow - axisPadding);
    const axisMax = visibleHigh + axisPadding;
    const chartData = cleanData.map(entry => (
        entry.y < axisMin || entry.y > axisMax ? { x: entry.x, y: null } : entry
    ));
    const relativeLabel = `${differenceFromAverage >= 0 ? '+' : ''}${differenceFromAverage.toFixed(1)}% vs avg`;
    const summary = document.getElementById(`${chartId}_summary`);
    if (summary) {
        summary.innerHTML = `
            <div><span>Current P/E</span><strong>${current.toFixed(1)}×</strong></div>
            <div><span>Historical average</span><strong>${average.toFixed(1)}×</strong></div>
            <div><span>Visible range</span><strong>${centralLow.toFixed(1)}–${centralHigh.toFixed(1)}×</strong></div>
            <div><span>Versus average</span><strong>${relativeLabel}</strong></div>`;
    }

    if (peBandChartInstances[chartId]) {
        peBandChartInstances[chartId].destroy();
    }

    const endLabelsPlugin = {
        id: `peEndLabels_${chartId}`,
        afterDatasetsDraw(chart) {
            const { ctx: drawingContext, chartArea, scales } = chart;
            const drawLabel = (value, text, fillColor, yOffset = 0) => {
                const y = scales.y.getPixelForValue(value) + yOffset;
                const x = chartArea.right + 8;
                const height = 22;
                drawingContext.save();
                drawingContext.font = '600 11px system-ui, sans-serif';
                const width = Math.max(66, drawingContext.measureText(text).width + 18);
                drawingContext.fillStyle = fillColor;
                drawingContext.beginPath();
                drawingContext.roundRect(x, y - height / 2, width, height, 4);
                drawingContext.fill();
                drawingContext.fillStyle = '#071018';
                drawingContext.textBaseline = 'middle';
                drawingContext.fillText(text, x + 9, y);
                drawingContext.restore();
            };
            const closeTogether = Math.abs(scales.y.getPixelForValue(current) - scales.y.getPixelForValue(average)) < 25;
            drawLabel(current, `${current.toFixed(2)} CURRENT`, '#f59e0b', closeTogether ? -12 : 0);
            drawLabel(average, `${average.toFixed(2)} AVG`, '#fcd34d', closeTogether ? 12 : 0);
        }
    };

    peBandChartInstances[chartId] = new Chart(ctx, {
        type: 'line',
        data: {
            datasets: [
                {
                    label: 'Trailing P/E',
                    data: chartData,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, .10)',
                    borderWidth: 2.25,
                    pointRadius: context => context.dataIndex === chartData.length - 1 ? 4 : 0,
                    pointHoverRadius: 5,
                    pointBackgroundColor: '#f59e0b',
                    spanGaps: false,
                    tension: 0.08,
                    fill: false
                },
                {
                    label: 'Historical average',
                    data: cleanData.map(entry => ({ x: entry.x, y: average })),
                    borderColor: '#fcd34d',
                    borderDash: [7, 6],
                    borderWidth: 1.5,
                    pointRadius: 0,
                    fill: false
                }
            ]
        },
        plugins: [endLabelsPlugin],
        options: {
            responsive: true,
            maintainAspectRatio: false,
            parsing: false,
            interaction: { mode: 'nearest', axis: 'x', intersect: false },
            layout: { padding: { right: 104 } },
            scales: {
                x: {
                    type: 'time',
                    time: { unit: 'year', tooltipFormat: 'yyyy-MM-dd', displayFormats: { year: 'yyyy' } },
                    title: { display: false },
                    grid: { color: 'rgba(148, 163, 184, .08)' }
                },
                y: {
                    position: 'right',
                    title: { display: false },
                    min: axisMin,
                    max: axisMax,
                    grid: { color: 'rgba(148, 163, 184, .08)' },
                    ticks: { callback: value => `${Number(value).toFixed(0)}×` }
                }
            },
            plugins: {
                legend: {
                    display: false,
                    labels: {
                        usePointStyle: true,
                        color: '#cbd5e1'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: context => `${context.dataset.label}: ${Number(context.parsed.y).toFixed(2)}×`
                    }
                },
                zoom: {
                    pan: { enabled: true, mode: 'x', modifierKey: 'shift' },
                    zoom: { wheel: { enabled: true, modifierKey: 'ctrl', speed: 0.08 }, pinch: { enabled: true }, mode: 'x' },
                    limits: { x: { minRange: 1000 * 60 * 60 * 24 * 30 } }
                }
            }
        },
    });
}

function formatNumber(value) {
    // Check if the value is numeric and format it, otherwise return 'N/A'
    return value != null && !isNaN(value) ? parseFloat(value).toLocaleString('en-US') : 'N/A';
}

//////////////////////////////////////////////////資產負債表Balance Sheet Statements////////////////////////////////
let balanceSheetChartInstances = {}; // 用於存儲不同國家的圖表實例

function fetchBalanceSheet() {
    const stockSymbol = fetchStock();
    const period = document.getElementById('period_2').value;
    const yearRange = document.getElementById('yearRange_2').value;  // 新增年份選擇
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_BalanceSheet(apiUrl, displayBalanceSheet, 'balanceSheetContainer', 'balanceSheetChartUS', period, yearRange);
}

function fetchJPBalanceSheet() {
    const stockSymbol = fetchJPStock();
    const period = document.getElementById('periodJP_2').value;
    const yearRange = document.getElementById('yearRangeJP_2').value;  // 新增年份選擇
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_BalanceSheet(apiUrl, displayBalanceSheet, 'balanceSheetContainerJP', 'balanceSheetChartJP', period, yearRange);
}

async function fetchTWBalanceSheet() {
    const stockSymbol = await fetchTWStock();
    const period = document.getElementById('periodTW_2').value;
    const yearRange = document.getElementById('yearRangeTW_2').value;  // 新增年份選擇
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_BalanceSheet(apiUrl, displayBalanceSheet, 'balanceSheetContainerTW', 'balanceSheetChartTW', period, yearRange);
}

function fetchEUBalanceSheet() {
    const stockSymbol = fetchEUStock();
    const period = document.getElementById('period_2EU').value;
    const yearRange = document.getElementById('yearRangeEU_2').value;  // 新增年份選擇
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_BalanceSheet(apiUrl, displayBalanceSheet, 'balanceSheetContainerEU', 'balanceSheetChartEU', period, yearRange);
}

function fetchKRBalanceSheet() {
    const stockSymbol = fetchKRStock();
    const period = document.getElementById('period_2KR').value;
    const yearRange = document.getElementById('yearRangeKR_2').value;  // 新增年份選擇
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_BalanceSheet(apiUrl, displayBalanceSheet, 'balanceSheetContainerKR', 'balanceSheetChartKR', period, yearRange);
}

function fetchHKBalanceSheet() {
    const stockSymbol = fetchHKStock();
    const period = document.getElementById('period_2HK').value;
    const yearRange = document.getElementById('yearRangeHK_2').value;  // 新增年份選擇
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_BalanceSheet(apiUrl, displayBalanceSheet, 'balanceSheetContainerHK', 'balanceSheetChartHK', period, yearRange);
}

function fetchCNBalanceSheet() {
    const stockSymbol = fetchCNStock();
    const period = document.getElementById('period_2CN').value;
    const yearRange = document.getElementById('yearRangeCN_2').value;  // 新增年份選擇
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}balance-sheet-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_BalanceSheet(apiUrl, displayBalanceSheet, 'balanceSheetContainerCN', 'balanceSheetChartCN', period, yearRange);
}

function fetchData_BalanceSheet(apiUrl, callback, containerId, chartId, period, yearRange) {
    const container = document.getElementById(containerId);
    resetState(chartId, containerId); // 假設 resetState 已定義
    container.innerHTML = '<p>Loading...</p>';

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error(`API 請求失敗，狀態碼: ${response.status}`);
            return response.json();
        })
        .then(data => {
            if (!Array.isArray(data) || data.length === 0) {
                container.innerHTML = '<p>No data found for this symbol.</p>';
                return;
            }

            // 直接將 API 傳回的完整 data 傳給 callback (displayBalanceSheet)
            callback(data, container, chartId, period, yearRange);
        })
        .catch(error => {
            console.error('Error fetching data: ', error);
            container.innerHTML = `<p>Error loading data: ${error.message}</p>`;
        });
}

function updateDisplayedYears_BS(data, container, chartId, period, yearRange) {
    if (!data || !Array.isArray(data)) {
        console.error("Data is undefined or not an array");
        return [];
    }

    const currentYear = new Date().getFullYear();
    console.log("Original Data Length:", data.length);  // 确认初始数据数量
    console.log("Year Range:", yearRange);  // 确认年份范围

    const filteredData = data.filter(entry => {
        const entryYear = parseInt(entry.calendarYear);
        if (yearRange === 'all') {
            return true; // 返回所有年份的数据
        } else {
            const yearRangeInt = parseInt(yearRange);
            return currentYear - entryYear <= yearRangeInt; // 根据年份范围过滤数据
        }
    });

    console.log("Filtered Data Length:", filteredData.length);  // 确认过滤后的数据数量
    return filteredData;  // 返回过滤后的数据
}

function displayBalanceSheet(data, container, chartId, period, yearRange) {
    const filteredDataForTable = selectFinancialPeriods(data, period, yearRange);
    const filteredDataForChart = filteredDataForTable.slice().sort((a, b) => new Date(a.date) - new Date(b.date));

    if (!filteredDataForTable || !Array.isArray(filteredDataForTable) || filteredDataForTable.length === 0) {
        container.innerHTML = '<p>Data not available.</p>';
        return;
    }

    let rows = {
        date: ['Date'],
        symbol: ['Symbol'],
        reportedCurrency: ['Reported Currency'],
        cik: ['CIK'],
        fillingDate: ['Filling Date'],
        acceptedDate: ['Accepted Date'],
        calendarYear: ['Calendar Year'],
        period: ['Period'],
        cashAndCashEquivalents: ['Cash and Cash Equivalents'],
        shortTermInvestments: ['Short Term Investments'],
        cashAndShortTermInvestments: ['Cash and Short Term Investments'],
        netReceivables: ['Net Receivables'],
        inventory: ['Inventory'],
        otherCurrentAssets: ['Other Current Assets'],
        totalCurrentAssets: ['Total Current Assets'],
        propertyPlantEquipmentNet: ['Property Plant Equipment Net'],
        goodwill: ['Goodwill'],
        intangibleAssets: ['Intangible Assets'],
        goodwillAndIntangibleAssets: ['Goodwill and Intangible Assets'],
        longTermInvestments: ['Long Term Investments'],
        taxAssets: ['Tax Assets'],
        otherNonCurrentAssets: ['Other Non-Current Assets'],
        totalNonCurrentAssets: ['Total Non-Current Assets'],
        otherAssets: ['Other Assets'],
        totalAssets: ['Total Assets'],
        accountPayables: ['Account Payables'],
        shortTermDebt: ['Short Term Debt'],
        taxPayables: ['Tax Payables'],
        deferredRevenue: ['Deferred Revenue'],
        otherCurrentLiabilities: ['Other Current Liabilities'],
        totalCurrentLiabilities: ['Total Current Liabilities'],
        longTermDebt: ['Long Term Debt'],
        deferredRevenueNonCurrent: ['Deferred Revenue Non-Current'],
        deferredTaxLiabilitiesNonCurrent: ['Deferred Tax Liabilities Non-Current'],
        otherNonCurrentLiabilities: ['Other Non-Current Liabilities'],
        totalNonCurrentLiabilities: ['Total Non-Current Liabilities'],
        otherLiabilities: ['Other Liabilities'],
        capitalLeaseObligations: ['Capital Lease Obligations'],
        totalLiabilities: ['Total Liabilities'],
        preferredStock: ['Preferred Stock'],
        commonStock: ['Common Stock'],
        retainedEarnings: ['Retained Earnings'],
        accumulatedOtherComprehensiveIncomeLoss: ['Accumulated Other Comprehensive Income Loss'],
        othertotalStockholdersEquity: ['Other Total Stockholders Equity'],
        totalStockholdersEquity: ['Total Stockholders Equity'],
        totalEquity: ['Total Equity'],
        totalLiabilitiesAndStockholdersEquity: ['Total Liabilities and Stockholders Equity'],
        minorityInterest: ['Minority Interest'],
        totalLiabilitiesAndTotalEquity: ['Total Liabilities and Total Equity'],
        totalInvestments: ['Total Investments'],
        totalDebt: ['Total Debt'],
        netDebt: ['Net Debt'],
        debtToAssetRate: ['Debt to Asset Rate']
    };

    // 填充 rows 資料
    filteredDataForTable.forEach((entry) => {
        rows.date.push(entry.date || 'N/A');
        rows.symbol.push(entry.symbol || 'N/A');
        rows.reportedCurrency.push(entry.reportedCurrency || 'N/A');
        rows.cik.push(entry.cik || 'N/A');
        rows.fillingDate.push(entry.fillingDate || 'N/A');
        rows.acceptedDate.push(entry.acceptedDate || 'N/A');
        rows.calendarYear.push(entry.calendarYear || 'N/A');
        rows.period.push(entry.period || 'N/A');
        rows.cashAndCashEquivalents.push(formatNumber(entry.cashAndCashEquivalents));
        rows.shortTermInvestments.push(formatNumber(entry.shortTermInvestments));
        rows.cashAndShortTermInvestments.push(formatNumber(entry.cashAndShortTermInvestments));
        rows.netReceivables.push(formatNumber(entry.netReceivables));
        rows.inventory.push(formatNumber(entry.inventory));
        rows.otherCurrentAssets.push(formatNumber(entry.otherCurrentAssets));
        rows.totalCurrentAssets.push(formatNumber(entry.totalCurrentAssets));
        rows.propertyPlantEquipmentNet.push(formatNumber(entry.propertyPlantEquipmentNet));
        rows.goodwill.push(formatNumber(entry.goodwill));
        rows.intangibleAssets.push(formatNumber(entry.intangibleAssets));
        rows.goodwillAndIntangibleAssets.push(formatNumber(entry.goodwillAndIntangibleAssets));
        rows.longTermInvestments.push(formatNumber(entry.longTermInvestments));
        rows.taxAssets.push(formatNumber(entry.taxAssets));
        rows.otherNonCurrentAssets.push(formatNumber(entry.otherNonCurrentAssets));
        rows.totalNonCurrentAssets.push(formatNumber(entry.totalNonCurrentAssets));
        rows.otherAssets.push(formatNumber(entry.otherAssets));
        rows.totalAssets.push(formatNumber(entry.totalAssets));
        rows.accountPayables.push(formatNumber(entry.accountPayables));
        rows.shortTermDebt.push(formatNumber(entry.shortTermDebt));
        rows.taxPayables.push(formatNumber(entry.taxPayables));
        rows.deferredRevenue.push(formatNumber(entry.deferredRevenue));
        rows.otherCurrentLiabilities.push(formatNumber(entry.otherCurrentLiabilities));
        rows.totalCurrentLiabilities.push(formatNumber(entry.totalCurrentLiabilities));
        rows.longTermDebt.push(formatNumber(entry.longTermDebt));
        rows.deferredRevenueNonCurrent.push(formatNumber(entry.deferredRevenueNonCurrent));
        rows.deferredTaxLiabilitiesNonCurrent.push(formatNumber(entry.deferredTaxLiabilitiesNonCurrent));
        rows.otherNonCurrentLiabilities.push(formatNumber(entry.otherNonCurrentLiabilities));
        rows.totalNonCurrentLiabilities.push(formatNumber(entry.totalNonCurrentLiabilities));
        rows.otherLiabilities.push(formatNumber(entry.otherLiabilities));
        rows.capitalLeaseObligations.push(formatNumber(entry.capitalLeaseObligations));
        rows.totalLiabilities.push(formatNumber(entry.totalLiabilities));
        rows.preferredStock.push(formatNumber(entry.preferredStock));
        rows.commonStock.push(formatNumber(entry.commonStock));
        rows.retainedEarnings.push(formatNumber(entry.retainedEarnings));
        rows.accumulatedOtherComprehensiveIncomeLoss.push(formatNumber(entry.accumulatedOtherComprehensiveIncomeLoss));
        rows.othertotalStockholdersEquity.push(formatNumber(entry.othertotalStockholdersEquity));
        rows.totalStockholdersEquity.push(formatNumber(entry.totalStockholdersEquity));
        rows.totalEquity.push(formatNumber(entry.totalEquity));
        rows.totalLiabilitiesAndStockholdersEquity.push(formatNumber(entry.totalLiabilitiesAndStockholdersEquity));
        rows.minorityInterest.push(formatNumber(entry.minorityInterest));
        rows.totalLiabilitiesAndTotalEquity.push(formatNumber(entry.totalLiabilitiesAndTotalEquity));
        rows.totalInvestments.push(formatNumber(entry.totalInvestments));
        rows.totalDebt.push(formatNumber(entry.totalDebt));
        rows.netDebt.push(formatNumber(entry.netDebt));

        let totalLiabilities = entry.totalLiabilities || 0;
        let totalAssets = entry.totalAssets || 0;
        let debtToAssetRate = totalAssets ? (totalLiabilities / totalAssets) : 0;
        rows.debtToAssetRate.push((debtToAssetRate * 100).toFixed(2) + '%');

        entry.debtToAssetRateValue = debtToAssetRate * 100;
    });

    let tableHtml = `
        <div class="table-scroll-wrapper">
            <table class="financial-table"><tbody>
                ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th>${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}
            </tbody></table>
        </div>`;

    // 創建容器結構，並綁定唯一的下載按鈕ID
    const downloadButtonId = `downloadBtn_${chartId}`;
    const pieChartId = `${chartId}Pie`;
    const latest = filteredDataForTable[0];
    const debtRate = Number(latest.totalAssets) !== 0
        ? (Number(latest.totalLiabilities) / Number(latest.totalAssets)) * 100
        : null;
    const snapshotHtml = financialSnapshotMarkup(latest, period, [
        { label: 'Total Assets', value: latest.totalAssets },
        { label: 'Total Liabilities', value: latest.totalLiabilities },
        { label: 'Total Equity', value: latest.totalEquity },
        { label: 'Cash & Equivalents', value: latest.cashAndCashEquivalents },
        { label: 'Total Debt', value: latest.totalDebt },
        { label: 'Debt / Assets', value: debtRate, options: { percent: true } }
    ]);
    container.innerHTML = `
        <div class="financial-report-section">
        <div class="report-header">
            <div><strong>${period === 'quarter' ? 'Quarterly' : 'Annual'} balance sheet</strong><span>Latest period appears first; swipe horizontally for history.</span></div>
            <button id="${downloadButtonId}">Download Excel</button>
        </div>
        ${snapshotHtml}
        <div class="chart-panel">
        <div class="scroll-container-x" id="${chartId}ScrollContainer">
            <div id="${chartId}Container">
                ${tableHtml}
            </div>
        </div>
        </div>
        <div class="financial-chart-grid">
        <div class="chart-panel">
            <div class="panel-header"><div><h2>Capital Structure</h2><p>Assets, liabilities, equity and debt-to-assets</p></div><button id="resetZoomBtn_BS_${chartId}">Reset Zoom</button></div>
            <canvas id="${chartId}"></canvas>
        </div>
        <div class="chart-panel financial-pie-panel">
            <div class="panel-header"><div><h2>Latest Balance Mix</h2><p>Liabilities and equity for ${financialPeriodLabel(latest, period)}</p></div></div>
            <canvas id="${pieChartId}"></canvas>
        </div>
        </div>
        </div>
    `;

    // 創建條形圖表
    createCombinedBalanceSheetChart(filteredDataForChart, chartId);

    // 創建圓餅圖，僅使用最新數據
    createPieChart(filteredDataForChart, pieChartId);

    // 綁定下載按鈕
    bindDownloadButton_BS(rows, data[0].symbol, downloadButtonId, "Balance Sheet");

    // +++ 新增的部分：綁定重設縮放按鈕的事件 +++
    const resetBtn = document.getElementById(`resetZoomBtn_BS_${chartId}`);
    if (resetBtn) {
        resetBtn.onclick = () => {
            if (balanceSheetChartInstances[chartId]) {
                balanceSheetChartInstances[chartId].resetZoom();
            }
        };
    }
}

function bindDownloadButton_BS(rows, symbol, buttonId, sheetName) {
    setTimeout(() => {
        const downloadBtn = document.getElementById(buttonId);
        if (downloadBtn) {
            // 先移除舊的事件綁定
            downloadBtn.onclick = null;

            // 直接使用新的事件處理函數綁定
            downloadBtn.onclick = function() {
                downloadExcel_BS(rows, symbol, sheetName);
            };
        }
    }, 100);  // 延遲執行以確保 DOM 已完全更新
}

function downloadExcel_BS(rows, symbol, sheetName) {
    // Check if rows is defined and not empty
    if (!rows || Object.keys(rows).length === 0) {
        alert('No data available for download.');
        return;
    }

    // Convert the rows object to an array format
    const data = Object.keys(rows).map(key => rows[key]);

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(data);

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, sheetName);

    // Use the stock symbol to name the file
    XLSX.writeFile(wb, `${symbol}_${sheetName.toLowerCase().replace(/ /g, '_')}.xlsx`);
}

/**
 * 創建一個包含資產、負債、權益（條形圖）和負債資產率（折線圖）的組合圖表。
 * 此版本已包含縮放 (zoom) 與平移 (pan) 功能。
 * @param {Array} data - 用於圖表的已過濾和排序的資料陣列。
 * @param {string} chartId - 要渲染圖表的 canvas 元素的 ID。
 */
function createCombinedBalanceSheetChart(data, chartId) {
    const canvas = document.getElementById(chartId);

    // 安全檢查，確保 canvas 元素存在
    if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
        console.error(`ID 為 ${chartId} 的 Canvas 元素未找到或不是一個 canvas 元素。`);
        return;
    }

    const ctx = canvas.getContext('2d');

    // 如果此 ID 已有圖表實例，先將其銷毀，以防止記憶體洩漏和渲染錯誤
    if (balanceSheetChartInstances[chartId]) {
        balanceSheetChartInstances[chartId].destroy();
    }

    // 創建新的 Chart.js 圖表實例
    balanceSheetChartInstances[chartId] = new Chart(ctx, {
        data: {
            labels: data.map(entry => entry.date),
            datasets: [
                {
                    type: 'bar',
                    label: '總資產 (Total Assets)',
                    data: data.map(entry => entry.totalAssets),
                    borderColor: 'rgb(253,206,170,1)',
                    backgroundColor: 'rgb(225,167,121,0.3)',
                    yAxisID: 'y', // 對應到左邊的 Y 軸
                    barPercentage: 0.8,
                    categoryPercentage: 0.8
                },
                {
                    type: 'bar',
                    label: '總負債 (Total Liabilities)',
                    data: data.map(entry => entry.totalLiabilities),
                    borderColor: 'rgba(102, 204, 204, 1)',
                    backgroundColor: 'rgba(102, 204, 204, 0.3)',
                    yAxisID: 'y', // 對應到左邊的 Y 軸
                    barPercentage: 0.8,
                    categoryPercentage: 0.8
                },
                {
                    type: 'bar',
                    label: '總權益 (Total Equity)',
                    data: data.map(entry => entry.totalEquity),
                    borderColor: 'rgba(153, 204, 255, 1)',
                    backgroundColor: 'rgba(153, 204, 255, 0.3)',
                    yAxisID: 'y', // 對應到左邊的 Y 軸
                    barPercentage: 0.8,
                    categoryPercentage: 0.8
                },
                {
                    type: 'line',
                    label: '負債資產率 (Debt to Asset Rate)',
                    data: data.map(entry => entry.debtToAssetRateValue),
                    borderColor: 'rgba(255, 153, 0, 1)',
                    backgroundColor: 'rgba(255, 153, 0, 0.3)',
                    yAxisID: 'y1', // 對應到右邊的 Y 軸
                    borderWidth: 2,
                    pointRadius: 3,
                    tension: 0.1 // 讓線條稍微平滑
                }
            ]
        },
        options: {
            responsive: true, // 圖表會自適應容器大小
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '日期 (Date)'
                    },
                    reverse: false
                },
                y: { // 左邊的 Y 軸 (數值)
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '數值 (Value)'
                    },
                    position: 'left'
                },
                y1: { // 右邊的 Y 軸 (百分比)
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '百分比 (%)'
                    },
                    position: 'right',
                    grid: {
                        drawOnChartArea: false // 不在圖表區域繪製此軸的網格線，避免混亂
                    }
                }
            },
            plugins: {
                // +++ 縮放與平移功能的設定 +++
                zoom: {
                    pan: {
                        enabled: true,  // 啟用平移功能
                        mode: 'x',      // 只允許在 x 軸（時間軸）上水平拖動
                    },
                    zoom: {
                        wheel: {
                            enabled: true, // 啟用滑鼠滾輪縮放
                        },
                        pinch: {
                            enabled: true, // 啟用在觸控設備上的手指開合縮放
                        },
                        mode: 'x',      // 縮放也只作用於 x 軸
                    }
                },
                // +++ 縮放設定結束 +++
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            const value = tooltipItem.raw;
                            if (value !== null) {
                                // 如果是負債率，則顯示百分比；否則，顯示千分位格式的數字
                                return tooltipItem.dataset.label.includes('Rate')
                                    ? value.toFixed(2) + '%'
                                    : value.toLocaleString();
                            }
                            return 'No data';
                        }
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'rgba(255, 255, 255, 1)',
                    bodyColor: 'rgba(255, 255, 255, 1)',
                    borderColor: 'rgba(255, 255, 255, 1)',
                    borderWidth: 1
                }
            }
        }
    });
}

/**
 * 根據最新的資產負債表數據，創建一個資產組成圓餅圖。
 * 此圖表顯示總負債和總權益佔總資產的百分比。
 * @param {Array} data - 包含多個時期資產負債表數據的陣列。
 * @param {string} chartId - 要渲染圖表的 canvas 元素的 ID。
 */
function createPieChart(data, chartId) {
    // 1. 獲取並驗證 Canvas 元素
    const canvas = document.getElementById(chartId);
    if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
        console.error(`ID 為 ${chartId} 的 Canvas 元素未找到或不是一個有效的 canvas 元素。`);
        return;
    }

    const ctx = canvas.getContext('2d');

    // 2. 如果此 ID 已有圖表實例，先將其銷毀，以防止渲染錯誤
    if (balanceSheetChartInstances[chartId]) {
        balanceSheetChartInstances[chartId].destroy();
    }

    // 3. 提取最新的數據點
    // 先對數據副本進行排序，以確保拿到的是最新日期的資料
    const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
    const latestData = sortedData[sortedData.length - 1];

    // 如果沒有有效數據，則直接返回
    if (!latestData) {
        console.error('沒有可用於圓餅圖的數據。');
        return;
    }

    // 4. 計算數據並處理邊界情況
    // 使用預設值 0 避免因 null 或 undefined 導致的錯誤
    const { totalAssets = 0, totalLiabilities = 0, totalEquity = 0 } = latestData;

    // 如果總資產為 0，則無法計算比例，直接返回
    if (totalAssets === 0) {
        console.error('總資產為零，無法創建圓餅圖。');
        // 可選：在畫布上顯示提示訊息
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('總資產為零，無法顯示圖表。', canvas.width / 2, canvas.height / 2);
        return;
    }

    // 計算負債和權益佔總資產的真實百分比
    const liabilityPercentage = (totalLiabilities / totalAssets) * 100;
    const equityPercentage = (totalEquity / totalAssets) * 100;

    // 5. 創建新的 Chart.js 圖表實例
    balanceSheetChartInstances[chartId] = new Chart(ctx, {
        type: 'pie', // 圖表類型為圓餅圖
        data: {
            // 標籤直接顯示項目和其百分比，更加直觀
            labels: [
                `總負債 (Liabilities): ${liabilityPercentage.toFixed(2)}%`,
                `總權益 (Equity): ${equityPercentage.toFixed(2)}%`
            ],
            datasets: [{
                label: '資產組成',
                // 數據為計算出的百分比
                data: [liabilityPercentage, equityPercentage],
                // 為每個分片設定背景顏色
                backgroundColor: [
                    'rgba(253, 206, 170, 0.7)', // 負債的顏色 (淡橘色)
                    'rgba(102, 204, 204, 0.7)'  // 權益的顏色 (淡藍綠色)
                ],
                // 為每個分片設定邊框顏色
                borderColor: [
                    'rgb(225, 167, 121)',
                    'rgba(102, 204, 204, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true, // 讓圖表自適應容器大小
            maintainAspectRatio: false, // 搭配 responsive:true 使用，避免圖表變形
            plugins: {
                // 為圖表新增一個主標題
                title: {
                    display: true,
                    text: `最新資產組成分析 (${latestData.date})`,
                    font: {
                        size: 18
                    }
                },
                // 圖例設定
                legend: {
                    position: 'top', // 圖例顯示在頂部
                },
                // 提示框 (Tooltip) 設定
                tooltip: {
                    callbacks: {
                        // 自訂提示框顯示的內容
                        label: function (tooltipItem) {
                            // 直接回傳標籤文字，因為我們已經將詳細資訊寫在標籤裡了
                            return tooltipItem.label;
                        }
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'rgba(255, 255, 255, 1)',
                    bodyColor: 'rgba(255, 255, 255, 1)',
                    borderColor: 'rgba(255, 255, 255, 1)',
                    borderWidth: 1
                }
            }
        }
    });
}

function formatNumber(value) {
    return value != null && !isNaN(value) ? parseFloat(value).toLocaleString('en-US') : 'N/A';
}

///////////////////////////////////現金流表Cashflow///////////////
let cashflowChartInstances = {}; // 用於存儲不同國家的圖表實例

function fetchCashflow() {
    const stockSymbol = fetchStock();
    const period = document.getElementById('period_3').value;
    const yearRange = document.getElementById('yearRange_3').value;  // 获取年份范围
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}cash-flow-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_Cashflow(apiUrl, displayCashflow, 'cashflowContainer', 'cashflowChartUS', period, yearRange);
}

function fetchJPCashflow() {
    const stockSymbol = fetchJPStock();
    const period = document.getElementById('periodJP_3').value;
    const yearRange = document.getElementById('yearRangeJP_3').value;  // 获取年份范围
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}cash-flow-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_Cashflow(apiUrl, displayCashflow, 'cashflowContainerJP', 'cashflowChartJP', period, yearRange);
}

async function fetchTWCashflow() {
    const stockSymbol = await fetchTWStock();
    const period = document.getElementById('periodTW_3').value;
    const yearRange = document.getElementById('yearRangeTW_3').value;  // 获取年份范围
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}cash-flow-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_Cashflow(apiUrl, displayCashflow, 'cashflowContainerTW', 'cashflowChartTW', period, yearRange);
}

function fetchEUCashflow() {
    const stockSymbol = fetchEUStock();
    const period = document.getElementById('period_3EU').value;
    const yearRange = document.getElementById('yearRangeEU_3').value;  // 获取年份范围
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}cash-flow-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_Cashflow(apiUrl, displayCashflow, 'cashflowContainerEU', 'cashflowChartEU', period, yearRange);
}

function fetchKRCashflow() {
    const stockSymbol = fetchKRStock();
    const period = document.getElementById('period_3KR').value;
    const yearRange = document.getElementById('yearRangeKR_3').value;  // 获取年份范围
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}cash-flow-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_Cashflow(apiUrl, displayCashflow, 'cashflowContainerKR', 'cashflowChartKR', period, yearRange);
}

function fetchHKCashflow() {
    const stockSymbol = fetchHKStock();
    const period = document.getElementById('period_3HK').value;
    const yearRange = document.getElementById('yearRangeHK_3').value;  // 获取年份范围
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}cash-flow-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_Cashflow(apiUrl, displayCashflow, 'cashflowContainerHK', 'cashflowChartHK', period, yearRange);
}

function fetchCNCashflow() {
    const stockSymbol = fetchCNStock();  // 获取中国股票代码
    const period = document.getElementById('period_3CN').value;  // 获取选定的期间（年度或季度）
    const yearRange = document.getElementById('yearRangeCN_3').value;  // 获取年份范围
    const apiKey = API_KEY;

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    const apiUrl = `${BASE_URL}cash-flow-statement?symbol=${stockSymbol}&period=${period}&limit=${financialStatementLimit(period, yearRange)}`;
    fetchData_Cashflow(apiUrl, displayCashflow, 'cashflowContainerCN', 'cashflowChartCN', period, yearRange);
}

function resetState_CF(chartId, containerId) {
    if (cashflowChartInstances[chartId]) {
        cashflowChartInstances[chartId].destroy();
        delete cashflowChartInstances[chartId];
    }

    // 清除容器的內容，防止殘留狀態
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '';
    }
}

function fetchData_Cashflow(apiUrl, callback, containerId, chartId, period, yearRange) {
    const container = document.getElementById(containerId);

    // 重置状态和清理容器
    resetState_CF(chartId, containerId);

    container.innerHTML = '<p>Loading...</p>';

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            if (!Array.isArray(data) || data.length === 0) {
                container.innerHTML = '<p>No data found for this symbol.</p>';
                return;
            }

            callback(data, containerId, chartId, period, yearRange);
        })
        .catch(error => {
            console.error('Error fetching data: ', error);
            container.innerHTML = '<p>Error loading data. Please check the console for more details.</p>';
        });
}

function updateDisplayedYears_CF(data, container, chartId, period, yearRange) {
    if (!data || !Array.isArray(data)) {
        console.error("Data is undefined or not an array");
        return [];
    }

    const currentYear = new Date().getFullYear();
    console.log("Original Data Length:", data.length);  // 确认初始数据数量
    console.log("Year Range:", yearRange);  // 确认年份范围

    const filteredData = data.filter(entry => {
        const entryYear = parseInt(entry.calendarYear);
        if (yearRange === 'all') {
            return true; // 返回所有年份的数据
        } else {
            const yearRangeInt = parseInt(yearRange);
            return currentYear - entryYear <= yearRangeInt; // 根据年份范围过滤数据
        }
    });

    console.log("Filtered Data Length:", filteredData.length);  // 确认过滤后的数据数量
    return filteredData;  // 返回过滤后的数据
}

function displayCashflow(data, containerId, chartId, period, yearRange) {
    const filteredDataForTable = selectFinancialPeriods(data, period, yearRange);
    const filteredDataForChart = filteredDataForTable.slice().sort((a, b) => new Date(a.date) - new Date(b.date));

    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container element with id ${containerId} not found.`);
        return;
    }

    if (!filteredDataForTable || !Array.isArray(filteredDataForTable) || filteredDataForTable.length === 0) {
        container.innerHTML = '<p>Data not available.</p>';
        return;
    }

    let rows = {
        date: ['Date'],
        symbol: ['Symbol'],
        reportedCurrency: ['Reported Currency'],
        cik: ['CIK'],
        fillingDate: ['Filling Date'],
        acceptedDate: ['Accepted Date'],
        calendarYear: ['Calendar Year'],
        period: ['Period'],
        netIncome: ['Net Income'],
        depreciationAndAmortization: ['Depreciation and Amortization'],
        deferredIncomeTax: ['Deferred Income Tax'],
        stockBasedCompensation: ['Stock Based Compensation'],
        changeInWorkingCapital: ['Change in Working Capital'],
        accountsReceivables: ['Accounts Receivables'],
        inventory: ['Inventory'],
        accountsPayables: ['Accounts Payables'],
        otherWorkingCapital: ['Other Working Capital'],
        otherNonCashItems: ['Other Non-Cash Items'],
        netCashProvidedByOperatingActivities: ['Net Cash Provided by Operating Activities'],
        investmentsInPropertyPlantAndEquipment: ['Investments in Property Plant and Equipment'],
        acquisitionsNet: ['Acquisitions Net'],
        purchasesOfInvestments: ['Purchases of Investments'],
        salesMaturitiesOfInvestments: ['Sales/Maturities of Investments'],
        otherInvestingActivites: ['Other Investing Activities'],
        netCashUsedForInvestingActivites: ['Net Cash Used for Investing Activities'],
        debtRepayment: ['Debt Repayment'],
        commonStockIssued: ['Common Stock Issued'],
        commonStockRepurchased: ['Common Stock Repurchased'],
        dividendsPaid: ['Dividends Paid'],
        otherFinancingActivites: ['Other Financing Activities'],
        netCashUsedProvidedByFinancingActivities: ['Net Cash Used/Provided by Financing Activities'],
        effectOfForexChangesOnCash: ['Effect of Forex Changes on Cash'],
        netChangeInCash: ['Net Change in Cash'],
        cashAtEndOfPeriod: ['Cash at End of Period'],
        cashAtBeginningOfPeriod: ['Cash at Beginning of Period'],
        operatingCashFlow: ['Operating Cash Flow'],
        capitalExpenditure: ['Capital Expenditure'],
        freeCashFlow: ['Free Cash Flow'],
        capexToOperatingCashFlow: ['Capex to Operating Cash Flow']
    };

    // 填充行數據
    filteredDataForTable.forEach(entry => {
        rows.date.push(entry.date || 'N/A');
        rows.symbol.push(entry.symbol || 'N/A');
        rows.reportedCurrency.push(entry.reportedCurrency || 'N/A');
        rows.cik.push(entry.cik || 'N/A');
        rows.fillingDate.push(entry.fillingDate || 'N/A');
        rows.acceptedDate.push(entry.acceptedDate || 'N/A');
        rows.calendarYear.push(entry.calendarYear || 'N/A');
        rows.period.push(entry.period || 'N/A');
        rows.netIncome.push(formatNumber(entry.netIncome));
        rows.depreciationAndAmortization.push(formatNumber(entry.depreciationAndAmortization));
        rows.deferredIncomeTax.push(formatNumber(entry.deferredIncomeTax));
        rows.stockBasedCompensation.push(formatNumber(entry.stockBasedCompensation));
        rows.changeInWorkingCapital.push(formatNumber(entry.changeInWorkingCapital));
        rows.accountsReceivables.push(formatNumber(entry.accountsReceivables));
        rows.inventory.push(formatNumber(entry.inventory));
        rows.accountsPayables.push(formatNumber(entry.accountsPayables));
        rows.otherWorkingCapital.push(formatNumber(entry.otherWorkingCapital));
        rows.otherNonCashItems.push(formatNumber(entry.otherNonCashItems));
        rows.netCashProvidedByOperatingActivities.push(formatNumber(entry.netCashProvidedByOperatingActivities));
        rows.investmentsInPropertyPlantAndEquipment.push(formatNumber(entry.investmentsInPropertyPlantAndEquipment));
        rows.acquisitionsNet.push(formatNumber(entry.acquisitionsNet));
        rows.purchasesOfInvestments.push(formatNumber(entry.purchasesOfInvestments));
        rows.salesMaturitiesOfInvestments.push(formatNumber(entry.salesMaturitiesOfInvestments));
        rows.otherInvestingActivites.push(formatNumber(entry.otherInvestingActivites));
        rows.netCashUsedForInvestingActivites.push(formatNumber(entry.netCashUsedForInvestingActivites));
        rows.debtRepayment.push(formatNumber(entry.debtRepayment));
        rows.commonStockIssued.push(formatNumber(entry.commonStockIssued));
        rows.commonStockRepurchased.push(formatNumber(entry.commonStockRepurchased));
        rows.dividendsPaid.push(formatNumber(entry.dividendsPaid));
        rows.otherFinancingActivites.push(formatNumber(entry.otherFinancingActivites));
        rows.netCashUsedProvidedByFinancingActivities.push(formatNumber(entry.netCashUsedProvidedByFinancingActivities));
        rows.effectOfForexChangesOnCash.push(formatNumber(entry.effectOfForexChangesOnCash));
        rows.netChangeInCash.push(formatNumber(entry.netChangeInCash));
        rows.cashAtEndOfPeriod.push(formatNumber(entry.cashAtEndOfPeriod));
        rows.cashAtBeginningOfPeriod.push(formatNumber(entry.cashAtBeginningOfPeriod));
        rows.operatingCashFlow.push(formatNumber(entry.operatingCashFlow));
        rows.capitalExpenditure.push(formatNumber(entry.capitalExpenditure));
        rows.freeCashFlow.push(formatNumber(entry.freeCashFlow));

        // 計算 Capex to Operating Cash Flow
        let capex = entry.capitalExpenditure || 0;
        let operatingCashFlow = entry.operatingCashFlow || 0;
        let capexToOperatingCashFlow = operatingCashFlow !== 0 ? Math.abs(capex / operatingCashFlow) * 100 : 0;
        rows.capexToOperatingCashFlow.push((capexToOperatingCashFlow || 0).toFixed(2) + '%');

        // 保存數值版本以供圖表使用
        entry.capexToOperatingCashFlowValue = capexToOperatingCashFlow;
    });

    // 構建 HTML 表格
    let tableHtml = `
        <div class="table-scroll-wrapper">
            <table class="financial-table"><tbody>
                ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th>${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}
            </tbody></table>
        </div>`;

    // --- ✨ 修改處：在 HTML 結構中加入重設按鈕 ---
    const downloadButtonId = `downloadBtn_${chartId}`;
    const latest = filteredDataForTable[0];
    const latestCapexRatio = Number(latest.operatingCashFlow) !== 0
        ? Math.abs(Number(latest.capitalExpenditure) / Number(latest.operatingCashFlow)) * 100
        : null;
    const snapshotHtml = financialSnapshotMarkup(latest, period, [
        { label: 'Operating Cash Flow', value: latest.operatingCashFlow },
        { label: 'Capital Expenditure', value: latest.capitalExpenditure },
        { label: 'Free Cash Flow', value: latest.freeCashFlow },
        { label: 'Net Change in Cash', value: latest.netChangeInCash },
        { label: 'Cash at Period End', value: latest.cashAtEndOfPeriod },
        { label: 'Capex / OCF', value: latestCapexRatio, options: { percent: true } }
    ]);
    container.innerHTML = `
        <div class="financial-report-section">
        <div class="report-header">
            <div><strong>${period === 'quarter' ? 'Quarterly' : 'Annual'} cash flow</strong><span>Latest period appears first; swipe horizontally for history.</span></div>
            <button id="${downloadButtonId}">Download Excel</button>
        </div>
        ${snapshotHtml}
        <div class="chart-panel">
        <div class="scroll-container-x" id="${chartId}ScrollContainer">
            <div id="${chartId}Container">
                ${tableHtml}
            </div>
        </div>
        </div>
        <div class="chart-panel chart-panel-wide">
            <div class="panel-header"><div><h2>Cash Generation</h2><p>Operating cash flow, investment, free cash flow and reinvestment ratio</p></div><button id="resetZoomBtn_CF_${chartId}">Reset Zoom</button></div>
            <canvas id="${chartId}"></canvas>
        </div>
        </div>
    `;

    // 繪製圖表
    createCashflowChart(filteredDataForChart, chartId);

    // 清除舊的事件並綁定新的下載按鈕事件
    bindDownloadButton_CF(rows, data[0].symbol, downloadButtonId, "Cash Flow");

    // --- ✨ 修改處：綁定重設縮放按鈕的點擊事件 ---
    const resetBtn = document.getElementById(`resetZoomBtn_CF_${chartId}`);
    if (resetBtn) {
        resetBtn.onclick = () => {
            if (cashflowChartInstances[chartId]) {
                cashflowChartInstances[chartId].resetZoom();
            }
        };
    }
}

function bindDownloadButton_CF(rows, symbol, buttonId, sheetName) {
    setTimeout(() => {
        const downloadBtn = document.getElementById(buttonId);
        if (downloadBtn) {
            // 先移除舊的事件綁定
            downloadBtn.onclick = null;

            // 直接使用新的事件處理函數綁定
            downloadBtn.onclick = function() {
                downloadExcel_CF(rows, symbol, sheetName);
            };
        }
    }, 100);  // 延遲執行以確保 DOM 已完全更新
}

function downloadExcel_CF(rows, symbol, sheetName) {
    // Check if rows is defined and not empty
    if (!rows || Object.keys(rows).length === 0) {
        alert('No data available for download.');
        return;
    }

    // Convert the rows object to an array format
    const data = Object.keys(rows).map(key => rows[key]);

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(data);

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, sheetName);

    // Use the stock symbol to name the file
    XLSX.writeFile(wb, `${symbol}_${sheetName.toLowerCase().replace(/ /g, '_')}.xlsx`);
}

function createCashflowChart(data, chartId) {
    const canvas = document.getElementById(chartId);

    if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
        console.error(`Canvas element with id ${chartId} not found or is not a canvas element.`);
        return;
    }

    const ctx = canvas.getContext('2d');

    // 銷毀現有圖表實例（如果存在）
    if (cashflowChartInstances[chartId]) {
        cashflowChartInstances[chartId].destroy();
    }

    cashflowChartInstances[chartId] = new Chart(ctx, {
        data: {
            labels: data.map(entry => entry.date),
            datasets: [
                {
                    type: 'bar',
                    label: 'Operating Cash Flow',
                    data: data.map(entry => entry.operatingCashFlow),
                    borderColor: 'rgb(253,206,170)',
                    backgroundColor: 'rgb(225,167,121)',
                    yAxisID: 'y'
                },
                {
                    type: 'bar',
                    label: 'Capital Expenditure',
                    data: data.map(entry => entry.capitalExpenditure),
                    borderColor: 'rgba(102, 204, 204, 1)',
                    backgroundColor: 'rgba(102, 204, 204, 0.3)',
                    yAxisID: 'y'
                },
                {
                    type: 'bar',
                    label: 'Free Cash Flow',
                    data: data.map(entry => entry.freeCashFlow),
                    borderColor: 'rgba(153, 204, 255, 1)',
                    backgroundColor: 'rgba(153, 204, 255, 0.3)',
                    yAxisID: 'y'
                },
                {
                    type: 'line',
                    label: 'Capex to Operating Cash Flow',
                    data: data.map(entry => entry.capexToOperatingCashFlowValue),
                    borderColor: 'rgba(255, 153, 0, 1)',
                    backgroundColor: 'rgba(255, 153, 0, 0.3)',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Date'
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Value'
                    },
                    position: 'left'
                },
                y1: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    },
                    position: 'right',
                    grid: {
                        drawOnChartArea: false
                    }
                }
            },
            plugins: {
                // --- ✨ 修改處：新增縮放與平移功能的設定 ---
                zoom: {
                    pan: {
                        enabled: true,    // 啟用平移
                        mode: 'x',        // 只在 x 軸上平移
                    },
                    zoom: {
                        wheel: {
                            enabled: true, // 啟用滾輪縮放
                        },
                        pinch: {
                            enabled: true, // 啟用觸控縮放
                        },
                        mode: 'x',        // 只在 x 軸上縮放
                    }
                },
                // --- 修改結束 ---
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            const value = tooltipItem.raw;
                            if (value !== null) {
                                return tooltipItem.dataset.label.includes('Capex to Operating Cash Flow')
                                    ? value.toFixed(2) + '%'
                                    : value.toLocaleString();
                            }
                            return 'No data';
                        }
                    },
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'rgba(255, 255, 255, 1)',
                    bodyColor: 'rgba(255, 255, 255, 1)',
                    borderColor: 'rgba(255, 255, 255, 1)',
                    borderWidth: 1
                }
            }
        }
    });
}

function formatNumber(value) {
    // Check if the value is numeric and format it, otherwise return 'N/A'
    return value != null && !isNaN(value) ? parseFloat(value).toLocaleString('en-US') : 'N/A';
}


//////////////法說會逐字稿 Earnings Call Transcript/////////////////
async function fetchEarningsCallTranscript() {
    const stockSymbol = fetchStock();
    const yearInput = document.getElementById('yearInput');
    const quarterInput = document.getElementById('quarterInput');
    const year = yearInput?.value.trim() || '';
    const quarter = quarterInput?.value.trim() || '';

    if (!stockSymbol) {
        return;
    }

    const params = new URLSearchParams({ symbol: stockSymbol });
    if (year && quarter) {
        params.set('year', year);
        params.set('quarter', quarter);
    }
    const apiUrl = `${BASE_URL}earning-call-transcript?${params.toString()}`;
    fetchData_Transcript(apiUrl, displayEarningsCallTranscript, 'earningsCallTranscriptContainer');
}

async function fetchRegionalEarningsCallTranscript(region) {
    const config = REGIONAL_MARKET_WORKSPACES[region];
    const stockFetcher = config && window[config.fetchStock];
    if (typeof stockFetcher !== 'function') return;
    const stockSymbol = await stockFetcher();
    if (!stockSymbol) return;

    const yearInput = document.getElementById(`yearInput${region}`);
    const quarterInput = document.getElementById(`quarterInput${region}`);
    const year = yearInput?.value.trim() || '';
    const quarter = quarterInput?.value.trim() || '';
    const params = new URLSearchParams({ symbol: stockSymbol });
    if (year && quarter) {
        params.set('year', year);
        params.set('quarter', quarter);
    }
    fetchData_Transcript(
        `${BASE_URL}earning-call-transcript?${params.toString()}`,
        displayEarningsCallTranscript,
        `earningsCallTranscriptContainer${region}`,
        region
    );
}

function fetchJPEarningsCallTranscript() { return fetchRegionalEarningsCallTranscript('JP'); }
function fetchTWEarningsCallTranscript() { return fetchRegionalEarningsCallTranscript('TW'); }
function fetchEUEarningsCallTranscript() { return fetchRegionalEarningsCallTranscript('EU'); }
function fetchKREarningsCallTranscript() { return fetchRegionalEarningsCallTranscript('KR'); }
function fetchHKEarningsCallTranscript() { return fetchRegionalEarningsCallTranscript('HK'); }
function fetchCNEarningsCallTranscript() { return fetchRegionalEarningsCallTranscript('CN'); }

function splitTranscriptIntoParagraphs(content) {
    const escapeText = value => String(value ?? '').replace(/[&<>'"]/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[char]));
    const normalized = String(content || '').replace(/\r\n?/g, '\n').trim();
    if (!normalized) return [];

    // FMP transcripts are not uniform. Some use "Name:" while TSLA and
    // several newer records use "Name :". Parse paragraph blocks first and
    // always preserve unmatched text so a formatting change can never hide it.
    const speakerAhead = /(?=(?:Operator|[A-Z][A-Za-z.'’\-]+(?:\s+[A-Z][A-Za-z.'’\-]+){0,5})\s*:\s*)/;
    const blocks = normalized
        .split(/\n\s*\n+/)
        .flatMap(block => block.split(new RegExp(`\\n+${speakerAhead.source}`, 'g')))
        .map(block => block.trim())
        .filter(Boolean);
    return blocks.map(block => {
        const speakerMatch = block.match(/^([A-Za-z][A-Za-z0-9 .,'’&()\/-]{0,100}?)\s*:\s*([\s\S]*)$/);
        if (speakerMatch) {
            return `<p class="transcript-paragraph"><strong class="transcript-speaker">${escapeText(speakerMatch[1])}</strong><span>${escapeText(speakerMatch[2])}</span></p>`;
        }
        return `<p class="transcript-paragraph"><span>${escapeText(block)}</span></p>`;
    });
}

function displayEarningsCallTranscript(transcript, container) {
    if (!transcript || !transcript.content) {
        container.innerHTML = '<p>資料不可用。</p>';
        return;
    }

    const parsedDate = transcript.date ? new Date(transcript.date) : null;
    const transcriptDate = parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toLocaleString('zh-TW') : '日期未提供';
    const paragraphs = splitTranscriptIntoParagraphs(transcript.content);
    const previewCount = Math.min(3, paragraphs.length);
    container._transcriptData = transcript;
    container.innerHTML = `
        <div class="transcript-meta">
            <div><span>發布時間</span><strong>${transcriptDate}</strong></div>
            <div class="transcript-period">FY ${transcript.year || '—'} · Q${transcript.quarter || '—'}</div>
        </div>
        <div class="transcript-reading-surface">
            <div class="transcript-preview">${paragraphs.slice(0, previewCount).join('')}${paragraphs.length > previewCount ? '<div class="transcript-fade" aria-hidden="true"></div>' : ''}</div>
            <div class="transcript-full" hidden>${paragraphs.join('')}</div>
        </div>
        <div class="transcript-toolbar" role="group" aria-label="逐字稿工具">
            <button type="button" class="transcript-action transcript-action-primary expand-transcript" onclick="expandTranscript(event)"><span aria-hidden="true">▤</span>閱讀全文</button>
            <button type="button" class="transcript-action collapse-transcript" hidden onclick="collapseTranscript(event)"><span aria-hidden="true">⌃</span>收合內容</button>
            <button type="button" class="transcript-action" onclick="copyTranscript(event)"><span aria-hidden="true">⧉</span>複製全文</button>
            <button type="button" class="transcript-action" onclick="downloadTranscript(event)"><span aria-hidden="true">⇩</span>下載 TXT</button>
        </div>`;
}

function downloadTranscript(event) {
    const container = event.currentTarget.closest('[id^="earningsCallTranscriptContainer"]');
    const transcript = container?._transcriptData;
    if (!transcript?.content) return;
    const fileName = `${transcript.symbol || 'Earnings'}_${transcript.year || ''}_Q${transcript.quarter || ''}_Transcript.txt`;
    const fileContent = `Stock Symbol: ${transcript.symbol || ''}\nFiscal Period: ${transcript.year || ''} Q${transcript.quarter || ''}\nDate: ${transcript.date || ''}\n\n${transcript.content}`;

    // 創建 Blob 對象
    const blob = new Blob([fileContent], { type: "text/plain;charset=utf-8" });

    // 生成下載鏈接並觸發下載
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}

function expandTranscript(event) {
    event.stopPropagation();
    const container = event.currentTarget.closest('[id^="earningsCallTranscriptContainer"]');
    if (!container) return;
    container.querySelector('.transcript-preview').hidden = true;
    container.querySelector('.transcript-full').hidden = false;
    container.querySelector('.expand-transcript').hidden = true;
    container.querySelector('.collapse-transcript').hidden = false;
    container.classList.add('transcript-expanded');
}

function collapseTranscript(event) {
    event.stopPropagation();
    const container = event.currentTarget.closest('[id^="earningsCallTranscriptContainer"]');
    if (!container) return;
    container.querySelector('.transcript-preview').hidden = false;
    container.querySelector('.transcript-full').hidden = true;
    container.querySelector('.expand-transcript').hidden = false;
    container.querySelector('.collapse-transcript').hidden = true;
    container.classList.remove('transcript-expanded');
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function copyTranscript(event) {
    const container = event.currentTarget.closest('[id^="earningsCallTranscriptContainer"]');
    const content = container?._transcriptData?.content;
    if (!content) return;
    try {
        await navigator.clipboard.writeText(content);
    } catch (_) {
        const textArea = document.createElement('textarea');
        textArea.value = content;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
    }
    const button = event.currentTarget;
    const original = button.innerHTML;
    button.innerHTML = '<span aria-hidden="true">✓</span>已複製';
    setTimeout(() => { button.innerHTML = original; }, 1600);
}

function fetchData_Transcript(apiUrl, callback, containerId, region = '') {
    const container = document.getElementById(containerId);
    container.innerHTML = '<div class="market-loading-state">正在尋找最新一季法說會逐字稿...</div>';
    fetch(apiUrl)
        .then(async response => ({ response, data: await response.json().catch(() => ({})) }))
        .then(({ response, data }) => {
            if (!response.ok || data?.error) {
                const message = data?.error || `逐字稿服務回傳 ${response.status}`;
                const planHint = data?.plan_required ? `<small>需要 FMP ${data.plan_required} 方案</small>` : '';
                container.innerHTML = `<div class="market-inline-notice market-inline-warning"><strong>${message}</strong>${planHint}</div>`;
            } else if (Array.isArray(data) && data.length > 0) {
                const latest = data[0];
                const yearInput = document.getElementById(`yearInput${region}`);
                const quarterInput = document.getElementById(`quarterInput${region}`);
                if (yearInput) yearInput.value = latest.year || latest.fiscalYear || '';
                if (quarterInput) quarterInput.value = String(latest.quarter || latest.period || '').replace(/^Q/i, '');
                callback(data[0], container);
                if (latest.cacheFallback) {
                    container.insertAdjacentHTML('afterbegin', '<div class="market-inline-notice">目前顯示本機快取版本；FMP 即時來源暫時無法使用。</div>');
                }
            } else {
                container.innerHTML = '<div class="market-inline-notice">目前找不到這檔股票的法說會逐字稿。</div>';
            }
        })
        .catch(error => {
            console.error('數據加載錯誤: ', error);
            container.innerHTML = '<div class="market-inline-notice market-inline-warning">逐字稿載入失敗，請稍後再試。</div>';
        });
}

//////////////法說會日曆 Earnings Call Calendar/////////////////

async function fetchEarningsCallCalendar() {
    const stockSymbol = fetchStock();  // 獲取股票代碼
    const apiKey = API_KEY;
    const container = document.getElementById('earningsCallCalendarContainer');

    // 顯示 "Loading..." 提示
    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    // 取得今天的日期
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    // 計算未來三個月與六個月的日期
    const threeMonthsFuture = new Date();
    threeMonthsFuture.setMonth(today.getMonth() + 3);
    const sixMonthsFuture = new Date();
    sixMonthsFuture.setMonth(today.getMonth() + 6);

    const threeMonthsFutureStr = threeMonthsFuture.toISOString().split('T')[0];
    const sixMonthsFutureStr = sixMonthsFuture.toISOString().split('T')[0];

    // 計算過去三個月與六個月的日期
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(today.getMonth() - 3);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(today.getMonth() - 6);

    const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
    const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];

    try {
        // 查詢未來三個月與六個月
        const futureApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${todayStr}&to=${threeMonthsFutureStr}`;
        const futureApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsFutureStr}&to=${sixMonthsFutureStr}`;

        const [futureResponse1, futureResponse2] = await Promise.all([
            fetch(futureApiUrl1).then(res => res.json()),
            fetch(futureApiUrl2).then(res => res.json())
        ]);

        // 查詢過去三個月與六個月
        const pastApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;
        const pastApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

        const [pastResponse1, pastResponse2] = await Promise.all([
            fetch(pastApiUrl1).then(res => res.json()),
            fetch(pastApiUrl2).then(res => res.json())
        ]);

        // 合併結果
        const allData = [...futureResponse1, ...futureResponse2, ...pastResponse1, ...pastResponse2];

        if (allData.length > 0) {
            displayEarningsCallCalendar(allData, 'earningsCallCalendarContainer', stockSymbol);
        } else {
            alert(`No earnings calendar data found for ${stockSymbol}.`);
        }
    } catch (error) {
        console.error('Error fetching earnings call calendar data:', error);
        alert('Unable to fetch earnings call data. Please try again later.');
    }
}

async function fetchJPEarningsCallCalendar() {
    const fromDateInput = document.getElementById('fromDateJP');
    const toDateInput = document.getElementById('toDateJP');
    const stockSymbol = fetchJPStock();
    const apiKey = API_KEY;
    const container = document.getElementById('earningsCallCalendarContainerJP');

    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    if (!fromDateInput.value || !toDateInput.value) {
        const today = new Date();
        const threeMonthsAgo = new Date(today);
        threeMonthsAgo.setMonth(today.getMonth() - 3);
        const sixMonthsAgo = new Date(today);
        sixMonthsAgo.setMonth(today.getMonth() - 6);
        const threeMonthsLater = new Date(today);
        threeMonthsLater.setMonth(today.getMonth() + 3);
        const sixMonthsLater = new Date(today);
        sixMonthsLater.setMonth(today.getMonth() + 6);

        const todayStr = today.toISOString().split('T')[0];
        const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
        const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];
        const threeMonthsLaterStr = threeMonthsLater.toISOString().split('T')[0];
        const sixMonthsLaterStr = sixMonthsLater.toISOString().split('T')[0];

        try {
            const futureApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${todayStr}&to=${threeMonthsLaterStr}`;
            const futureApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsLaterStr}&to=${sixMonthsLaterStr}`;
            const pastApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;
            const pastApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

            const [futureResponse1, futureResponse2, pastResponse1, pastResponse2] = await Promise.all([
                fetch(futureApiUrl1), fetch(futureApiUrl2), fetch(pastApiUrl1), fetch(pastApiUrl2)
            ]);

            const futureData1 = await futureResponse1.json();
            const futureData2 = await futureResponse2.json();
            const pastData1 = await pastResponse1.json();
            const pastData2 = await pastResponse2.json();

            const allData = [...futureData1, ...futureData2, ...pastData1, ...pastData2];

            if (allData.length > 0) {
                fromDateInput.value = sixMonthsAgoStr;
                toDateInput.value = sixMonthsLaterStr;
                displayEarningsCallCalendar_JP(allData, 'earningsCallCalendarContainerJP', stockSymbol);
            } else {
                alert(`No earnings calendar data found for ${stockSymbol}.`);
            }
        } catch (error) {
            console.error('Error fetching earnings call calendar data:', error);
            alert('Unable to fetch earnings call data. Please try again later.');
        }
    } else {
        const fromDate = fromDateInput.value;
        const toDate = toDateInput.value;
        const apiUrl = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${fromDate}&to=${toDate}`;
        fetchData_2(apiUrl, (data) => displayEarningsCallCalendar_JP(data, 'earningsCallCalendarContainerJP', stockSymbol), 'earningsCallCalendarContainerJP');
    }
}

async function fetchTWEarningsCallCalendar() {
    const fromDateInput = document.getElementById('fromDateTW');
    const toDateInput = document.getElementById('toDateTW');
    const stockSymbol = await fetchTWStock();
    const apiKey = API_KEY;
    const container = document.getElementById('earningsCallCalendarContainerTW');

    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    if (!fromDateInput.value || !toDateInput.value) {
        const today = new Date();
        const threeMonthsAgo = new Date(today);
        threeMonthsAgo.setMonth(today.getMonth() - 3);
        const sixMonthsAgo = new Date(today);
        sixMonthsAgo.setMonth(today.getMonth() - 6);
        const threeMonthsLater = new Date(today);
        threeMonthsLater.setMonth(today.getMonth() + 3);
        const sixMonthsLater = new Date(today);
        sixMonthsLater.setMonth(today.getMonth() + 6);

        const todayStr = today.toISOString().split('T')[0];
        const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
        const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];
        const threeMonthsLaterStr = threeMonthsLater.toISOString().split('T')[0];
        const sixMonthsLaterStr = sixMonthsLater.toISOString().split('T')[0];

        try {
            const futureApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${todayStr}&to=${threeMonthsLaterStr}`;
            const futureApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsLaterStr}&to=${sixMonthsLaterStr}`;
            const pastApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;
            const pastApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

            const [futureResponse1, futureResponse2, pastResponse1, pastResponse2] = await Promise.all([
                fetch(futureApiUrl1), fetch(futureApiUrl2), fetch(pastApiUrl1), fetch(pastApiUrl2)
            ]);

            const futureData1 = await futureResponse1.json();
            const futureData2 = await futureResponse2.json();
            const pastData1 = await pastResponse1.json();
            const pastData2 = await pastResponse2.json();

            const allData = [...futureData1, ...futureData2, ...pastData1, ...pastData2];

            if (allData.length > 0) {
                fromDateInput.value = sixMonthsAgoStr;
                toDateInput.value = sixMonthsLaterStr;
                displayEarningsCallCalendar(allData, 'earningsCallCalendarContainerTW', stockSymbol);
            } else {
                alert(`No earnings calendar data found for ${stockSymbol}.`);
            }
        } catch (error) {
            console.error('Error fetching earnings call calendar data:', error);
            alert('Unable to fetch earnings call data. Please try again later.');
        }
    } else {
        const fromDate = fromDateInput.value;
        const toDate = toDateInput.value;
        const apiUrl = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${fromDate}&to=${toDate}`;
        fetchData_2(apiUrl, (data) => displayEarningsCallCalendar(data, 'earningsCallCalendarContainerTW', stockSymbol), 'earningsCallCalendarContainerTW');
    }
}

async function fetchEUEarningsCallCalendar() {
    const fromDateInput = document.getElementById('fromDateEU');
    const toDateInput = document.getElementById('toDateEU');
    const stockSymbol = fetchEUStock();
    const apiKey = API_KEY;
    const container = document.getElementById('earningsCallCalendarContainerEU');

    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    if (!fromDateInput.value || !toDateInput.value) {
        const today = new Date();
        const threeMonthsAgo = new Date(today);
        threeMonthsAgo.setMonth(today.getMonth() - 3);
        const sixMonthsAgo = new Date(today);
        sixMonthsAgo.setMonth(today.getMonth() - 6);
        const threeMonthsLater = new Date(today);
        threeMonthsLater.setMonth(today.getMonth() + 3);
        const sixMonthsLater = new Date(today);
        sixMonthsLater.setMonth(today.getMonth() + 6);

        const todayStr = today.toISOString().split('T')[0];
        const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
        const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];
        const threeMonthsLaterStr = threeMonthsLater.toISOString().split('T')[0];
        const sixMonthsLaterStr = sixMonthsLater.toISOString().split('T')[0];

        try {
            const futureApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${todayStr}&to=${threeMonthsLaterStr}`;
            const futureApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsLaterStr}&to=${sixMonthsLaterStr}`;
            const pastApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;
            const pastApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

            const [futureResponse1, futureResponse2, pastResponse1, pastResponse2] = await Promise.all([
                fetch(futureApiUrl1), fetch(futureApiUrl2), fetch(pastApiUrl1), fetch(pastApiUrl2)
            ]);

            const futureData1 = await futureResponse1.json();
            const futureData2 = await futureResponse2.json();
            const pastData1 = await pastResponse1.json();
            const pastData2 = await pastResponse2.json();

            const allData = [...futureData1, ...futureData2, ...pastData1, ...pastData2];

            if (allData.length > 0) {
                fromDateInput.value = sixMonthsAgoStr;
                toDateInput.value = sixMonthsLaterStr;
                displayEarningsCallCalendar(allData, 'earningsCallCalendarContainerEU', stockSymbol);
            } else {
                alert(`No earnings calendar data found for ${stockSymbol}.`);
            }
        } catch (error) {
            console.error('Error fetching earnings call calendar data:', error);
            alert('Unable to fetch earnings call data. Please try again later.');
        }
    } else {
        const fromDate = fromDateInput.value;
        const toDate = toDateInput.value;
        const apiUrl = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${fromDate}&to=${toDate}`;
        fetchData_2(apiUrl, (data) => displayEarningsCallCalendar(data, 'earningsCallCalendarContainerEU', stockSymbol), 'earningsCallCalendarContainerEU');
    }
}

async function fetchKREarningsCallCalendar() {
    const fromDateInput = document.getElementById('fromDateKR');
    const toDateInput = document.getElementById('toDateKR');
    const stockSymbol = fetchKRStock();
    const apiKey = API_KEY;
    const container = document.getElementById('earningsCallCalendarContainerKR');

    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    if (!fromDateInput.value || !toDateInput.value) {
        const today = new Date();
        const threeMonthsAgo = new Date(today);
        threeMonthsAgo.setMonth(today.getMonth() - 3);
        const sixMonthsAgo = new Date(today);
        sixMonthsAgo.setMonth(today.getMonth() - 6);
        const threeMonthsLater = new Date(today);
        threeMonthsLater.setMonth(today.getMonth() + 3);
        const sixMonthsLater = new Date(today);
        sixMonthsLater.setMonth(today.getMonth() + 6);

        const todayStr = today.toISOString().split('T')[0];
        const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
        const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];
        const threeMonthsLaterStr = threeMonthsLater.toISOString().split('T')[0];
        const sixMonthsLaterStr = sixMonthsLater.toISOString().split('T')[0];

        try {
            const futureApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${todayStr}&to=${threeMonthsLaterStr}`;
            const futureApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsLaterStr}&to=${sixMonthsLaterStr}`;
            const pastApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;
            const pastApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

            const [futureResponse1, futureResponse2, pastResponse1, pastResponse2] = await Promise.all([
                fetch(futureApiUrl1), fetch(futureApiUrl2), fetch(pastApiUrl1), fetch(pastApiUrl2)
            ]);

            const futureData1 = await futureResponse1.json();
            const futureData2 = await futureResponse2.json();
            const pastData1 = await pastResponse1.json();
            const pastData2 = await pastResponse2.json();

            const allData = [...futureData1, ...futureData2, ...pastData1, ...pastData2];

            if (allData.length > 0) {
                fromDateInput.value = sixMonthsAgoStr;
                toDateInput.value = sixMonthsLaterStr;
                displayEarningsCallCalendar(allData, 'earningsCallCalendarContainerKR', stockSymbol);
            } else {
                alert(`No earnings calendar data found for ${stockSymbol}.`);
            }
        } catch (error) {
            console.error('Error fetching earnings call calendar data:', error);
            alert('Unable to fetch earnings call data. Please try again later.');
        }
    } else {
        const fromDate = fromDateInput.value;
        const toDate = toDateInput.value;
        const apiUrl = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${fromDate}&to=${toDate}`;
        fetchData_2(apiUrl, (data) => displayEarningsCallCalendar(data, 'earningsCallCalendarContainerKR', stockSymbol), 'earningsCallCalendarContainerKR');
    }
}

async function fetchHKEarningsCallCalendar() {
    const fromDateInput = document.getElementById('fromDateHK');
    const toDateInput = document.getElementById('toDateHK');
    const stockSymbol = fetchHKStock();
    const apiKey = API_KEY;
    const container = document.getElementById('earningsCallCalendarContainerHK');

    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    if (!fromDateInput.value || !toDateInput.value) {
        const today = new Date();
        const threeMonthsAgo = new Date(today);
        threeMonthsAgo.setMonth(today.getMonth() - 3);
        const sixMonthsAgo = new Date(today);
        sixMonthsAgo.setMonth(today.getMonth() - 6);
        const threeMonthsLater = new Date(today);
        threeMonthsLater.setMonth(today.getMonth() + 3);
        const sixMonthsLater = new Date(today);
        sixMonthsLater.setMonth(today.getMonth() + 6);

        const todayStr = today.toISOString().split('T')[0];
        const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
        const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];
        const threeMonthsLaterStr = threeMonthsLater.toISOString().split('T')[0];
        const sixMonthsLaterStr = sixMonthsLater.toISOString().split('T')[0];

        try {
            const futureApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${todayStr}&to=${threeMonthsLaterStr}`;
            const futureApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsLaterStr}&to=${sixMonthsLaterStr}`;
            const pastApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;
            const pastApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

            const [futureResponse1, futureResponse2, pastResponse1, pastResponse2] = await Promise.all([
                fetch(futureApiUrl1), fetch(futureApiUrl2), fetch(pastApiUrl1), fetch(pastApiUrl2)
            ]);

            const futureData1 = await futureResponse1.json();
            const futureData2 = await futureResponse2.json();
            const pastData1 = await pastResponse1.json();
            const pastData2 = await pastResponse2.json();

            const allData = [...futureData1, ...futureData2, ...pastData1, ...pastData2];

            if (allData.length > 0) {
                fromDateInput.value = sixMonthsAgoStr;
                toDateInput.value = sixMonthsLaterStr;
                displayEarningsCallCalendar(allData, 'earningsCallCalendarContainerHK', stockSymbol);
            } else {
                alert(`No earnings calendar data found for ${stockSymbol}.`);
            }
        } catch (error) {
            console.error('Error fetching earnings call calendar data:', error);
            alert('Unable to fetch earnings call data. Please try again later.');
        }
    } else {
        const fromDate = fromDateInput.value;
        const toDate = toDateInput.value;
        const apiUrl = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${fromDate}&to=${toDate}`;
        fetchData_2(apiUrl, (data) => displayEarningsCallCalendar(data, 'earningsCallCalendarContainerHK', stockSymbol), 'earningsCallCalendarContainerHK');
    }
}

async function fetchCNEarningsCallCalendar() {
    const fromDateInput = document.getElementById('fromDateCN');
    const toDateInput = document.getElementById('toDateCN');
    const stockSymbol = fetchCNStock();
    const apiKey = API_KEY;
    const container = document.getElementById('earningsCallCalendarContainerCN');

    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    if (!fromDateInput.value || !toDateInput.value) {
        const today = new Date();
        const threeMonthsAgo = new Date(today);
        threeMonthsAgo.setMonth(today.getMonth() - 3);
        const sixMonthsAgo = new Date(today);
        sixMonthsAgo.setMonth(today.getMonth() - 6);
        const threeMonthsLater = new Date(today);
        threeMonthsLater.setMonth(today.getMonth() + 3);
        const sixMonthsLater = new Date(today);
        sixMonthsLater.setMonth(today.getMonth() + 6);

        const todayStr = today.toISOString().split('T')[0];
        const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
        const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];
        const threeMonthsLaterStr = threeMonthsLater.toISOString().split('T')[0];
        const sixMonthsLaterStr = sixMonthsLater.toISOString().split('T')[0];

        try {
            const futureApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${todayStr}&to=${threeMonthsLaterStr}`;
            const futureApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsLaterStr}&to=${sixMonthsLaterStr}`;
            const pastApiUrl1 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;
            const pastApiUrl2 = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

            const [futureResponse1, futureResponse2, pastResponse1, pastResponse2] = await Promise.all([
                fetch(futureApiUrl1), fetch(futureApiUrl2), fetch(pastApiUrl1), fetch(pastApiUrl2)
            ]);

            const futureData1 = await futureResponse1.json();
            const futureData2 = await futureResponse2.json();
            const pastData1 = await pastResponse1.json();
            const pastData2 = await pastResponse2.json();

            const allData = [...futureData1, ...futureData2, ...pastData1, ...pastData2];

            if (allData.length > 0) {
                fromDateInput.value = sixMonthsAgoStr;
                toDateInput.value = sixMonthsLaterStr;
                displayEarningsCallCalendar(allData, 'earningsCallCalendarContainerCN', stockSymbol);
            } else {
                alert(`No earnings calendar data found for ${stockSymbol}.`);
            }
        } catch (error) {
            console.error('Error fetching earnings call calendar data:', error);
            alert('Unable to fetch earnings call data. Please try again later.');
        }
    } else {
        const fromDate = fromDateInput.value;
        const toDate = toDateInput.value;
        const apiUrl = `${BASE_URL}earnings-calendar?symbol=${stockSymbol}&from=${fromDate}&to=${toDate}`;
        fetchData_2(apiUrl, (data) => displayEarningsCallCalendar(data, 'earningsCallCalendarContainerCN', stockSymbol), 'earningsCallCalendarContainerCN');
    }
}

function displayEarningsCallCalendar(data, containerId, stockSymbol) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error('Container element not found');
        return;
    }

    if (!data || !Array.isArray(data)) {
        container.innerHTML = '<p>Error loading data: Data is not an array or is undefined.</p>';
        return;
    }

    // 過濾股票代碼並按日期排序 (由舊到新)
    const earningsData = stockSymbol ? data.filter(item => item.symbol.toUpperCase() === stockSymbol).sort((a, b) => new Date(a.date) - new Date(b.date)) : data.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (earningsData.length === 0) {
        container.innerHTML = `<p>No earnings calendar data found for ${stockSymbol}.</p>`;
        return;
    }

    // 建立表格結構
    let rows = {
        date: ['Date'],
        symbol: ['Symbol'],
        eps: ['EPS'],
        estimatedEPS: ['Estimated EPS'],
        revenue: ['Revenue'],
        estimatedRevenue: ['Estimated Revenue']
    };

    // 填充資料
    earningsData.forEach(item => {
        rows.date.push(item.date || 'N/A');
        rows.symbol.push(item.symbol || 'N/A');
        rows.eps.push(item.eps !== null ? item.eps.toFixed(4) : 'N/A');
        rows.estimatedEPS.push(item.epsEstimated !== null ? item.epsEstimated.toFixed(4) : 'N/A');
        rows.revenue.push(item.revenue !== null ? item.revenue.toLocaleString() : 'N/A');
        rows.estimatedRevenue.push(item.revenueEstimated !== null ? item.revenueEstimated.toLocaleString() : 'N/A');
    });

    // 建立 HTML 表格，並讓表格自動適應頁面
    let tableHtml = `
    <div style="display: flex; overflow-x: auto; overflow-y: visible;">
     
        <div class="fixed-header-column">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th></tr>`).join('')}
            </table>
        </div>
        <div class="scroll-right" style="overflow-x: auto; height: auto; white-space: nowrap;">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr>${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}
            </table>
        </div>
    </div>
    `;

    container.innerHTML = tableHtml;
}

function displayEarningsCallCalendar_JP(data, containerId, stockSymbol) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error('Container element not found');
        return;
    }

    if (!data || !Array.isArray(data)) {
        container.innerHTML = '<p>Error loading data: Data is not an array or is undefined.</p>';
        return;
    }

    // 過濾股票代碼並按日期排序 (由舊到新)
    const earningsData = stockSymbol ? data.filter(item => item.symbol.toUpperCase() === stockSymbol).sort((a, b) => new Date(a.date) - new Date(b.date)) : data.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (earningsData.length === 0) {
        container.innerHTML = `<p>No earnings calendar data found for ${stockSymbol}.</p>`;
        return;
    }

    // 建立表格結構
    let rows = {
        date: ['Date'],
        symbol: ['Symbol'],
        eps: ['EPS'],
        estimatedEPS: ['Estimated EPS'],
        revenue: ['Revenue'],
        estimatedRevenue: ['Estimated Revenue']
    };

    // 填充資料
    earningsData.forEach(item => {
        rows.date.push(item.date || 'N/A');
        rows.symbol.push(item.symbol || 'N/A');
        rows.eps.push(item.eps !== null ? item.eps.toFixed(4) : 'N/A');
        rows.estimatedEPS.push(item.epsEstimated !== null ? item.epsEstimated.toFixed(4) : 'N/A');
        rows.revenue.push(item.revenue !== null ? item.revenue.toLocaleString() : 'N/A');
        rows.estimatedRevenue.push(item.revenueEstimated !== null ? item.revenueEstimated.toLocaleString() : 'N/A');
    });

    // 建立 HTML 表格，並讓表格自動適應頁面
    let tableHtml = `
    <div style="display: flex; overflow-x: auto; overflow-y: visible;">
        <div class="fixed-header-column">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th></tr>`).join('')}
            </table>
        </div>
        <div class="scroll-right" style="overflow-x: auto; height: auto; white-space: nowrap;">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr>${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}
            </table>
        </div>
    </div>
    `;

    container.innerHTML = tableHtml;
}

function fetchData_2(apiUrl, callback, containerId) {
    const container = document.getElementById(containerId);

    // 顯示 "Loading..." 提示
    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            console.log('Data received:', data); // 查看原始返回數據
            // 確保 data 是一個陣列
            if (Array.isArray(data)) {
                if (data.length > 0) {
                    callback(data, containerId);
                } else {
                    container.innerHTML = '<p>No data found for this symbol.</p>';
                }
            } else if (data !== undefined) {
                // 如果 data 不是陣列,也不是 undefined,則視為錯誤
                throw new Error('Data is not an array');
            } else {
                // 如果 data 是 undefined,顯示錯誤訊息
                container.innerHTML = '<p>Error loading data: Data is not an array or is undefined.</p>';
            }
        })
        .catch(error => {
            console.error('Error fetching data: ', error);
            container.innerHTML = `<p>Error loading data: ${error.message}. Please check the console for more details.</p>`;
        });
}


//////////////歷史獲利和未來獲利 Historical and Future Earnings/////////////////

async function fetch_historical_earning_calendar() {
    const stockSymbol = fetchStock();
    const apiKey = API_KEY; // 你的 API 密鑰
    const container = document.getElementById('historicalEarningsContainer');

    if (!stockSymbol) {
        alert('Please enter a stock symbol.');
        return;
    }

    // 顯示 "Loading..." 提示
    container.innerHTML = '<p>Loading...</p>';

    // 取得今天的日期
    const today = new Date();

    // 取得三個月前的日期
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(today.getMonth() - 3);

    // 取得六個月前的日期
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(today.getMonth() - 6);

    // 將日期轉換為 YYYY-MM-DD 格式
    const todayStr = today.toISOString().split('T')[0];
    const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
    const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];

    // // 自動填入日期到 input 欄位
    // document.getElementById('fromDate_1').value = sixMonthsAgoStr;
    // document.getElementById('toDate_1').value = todayStr;

    // 進行第一次查詢（今天到三個月前）
    const firstApiUrl = `${BASE_URL}earnings?symbol=${stockSymbol}&from=${threeMonthsAgoStr}&to=${todayStr}`;

    // 進行第二次查詢（三個月前到六個月前）
    const secondApiUrl = `${BASE_URL}earnings?symbol=${stockSymbol}&from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;

    try {
        // 等待兩次 API 請求結果
        const [firstData, secondData] = await Promise.all([
            fetch(firstApiUrl).then(res => res.json()),
            fetch(secondApiUrl).then(res => res.json())
        ]);

        // 合併結果
        const allData = [...firstData, ...secondData];

        // 檢查是否有資料並顯示
        if (allData.length > 0) {
            display_historical_earning_calendar(allData, container);
        } else {
            container.innerHTML = `<p>No historical earnings data found for ${stockSymbol}.</p>`;
        }
    } catch (error) {
        console.error('Error fetching historical earnings data: ', error);
        container.innerHTML = `<p>Error loading data: ${error.message}. Please try again later.</p>`;
    }
}

function display_historical_earning_calendar(data, container) {
    // 檢查是否有資料
    if (!data || data.length === 0) {
        container.innerHTML = '<p>No data available.</p>';
        return;
    }

    // 按日期對資料進行排序（由舊到新）
    data.sort((a, b) => new Date(a.date) - new Date(b.date));

    // 建立表格結構
    let rows = {
        date: ['Date'],
        symbol: ['Symbol'],
        eps: ['EPS'],
        estimatedEPS: ['Estimated EPS'],
        epsDifference: ['EPS 預期差異'],
        time: ['Time'],
        revenue: ['Revenue'],
        estimatedRevenue: ['Estimated Revenue'],
        revenueDifference: ['營收預期差異'],
        fiscalDateEnding: ['Fiscal Date Ending']
    };

    // 填入資料
    data.forEach(item => {
        rows.date.push(item.date || 'N/A');
        rows.symbol.push(item.symbol || 'N/A');
        rows.eps.push(item.eps != null ? item.eps : 'N/A');
        rows.estimatedEPS.push(item.epsEstimated != null ? item.epsEstimated : 'N/A');

        // 計算 EPS 差異
        if (item.eps != null && item.epsEstimated != null && item.epsEstimated !== 0) {
            const epsDifference = ((item.eps - item.epsEstimated) / item.epsEstimated * 100).toFixed(2) + '%';
            rows.epsDifference.push(epsDifference);
        } else {
            rows.epsDifference.push('N/A');
        }

        rows.time.push(item.time || 'N/A');
        rows.revenue.push(item.revenue != null ? item.revenue.toLocaleString() : 'N/A');
        rows.estimatedRevenue.push(item.revenueEstimated != null ? item.revenueEstimated.toLocaleString() : 'N/A');

        // 計算營收差異
        if (item.revenue != null && item.revenueEstimated != null && item.revenueEstimated !== 0) {
            const revenueDifference = ((item.revenue - item.revenueEstimated) / item.revenueEstimated * 100).toFixed(2) + '%';
            rows.revenueDifference.push(revenueDifference);
        } else {
            rows.revenueDifference.push('N/A');
        }

        rows.fiscalDateEnding.push(item.fiscalDateEnding || 'N/A');
    });

    // 構建 HTML 表格
    let tableHtml = `
    <div style="display: flex; overflow-x: auto; overflow-y: visible;">
        <div class="fixed-header-column">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th></tr>`).join('')}
            </table>
        </div>
        <div class="scroll-right" style="overflow-x: auto; height: auto; white-space: nowrap;">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr>${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}
            </table>
        </div>
    </div>
    `;


    container.innerHTML = tableHtml;
}

async function fetchData_historical_earning_calendar(apiUrl, callback, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '<p>Loading...</p>';

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.error) {
            container.innerHTML = `<p>Error loading data: ${data.error}</p>`;
        } else {
            callback(data, container);
        }
    } catch (error) {
        console.error('Error fetching data: ', error);
        container.innerHTML = '<p>Error loading data. Please check the console for more details.</p>';
    }
}


//////////////股利發放日期/////////////////
async function fetch_stock_dividend_calendar() {
    const fromDateInput = document.getElementById('fromDate_2').value;
    const toDateInput = document.getElementById('toDate_2').value;
    const apiKey = API_KEY; // 请替换成您的 API 密钥
    const container = document.getElementById('stockDividendCalendarContainer');
    const stockSymbol = fetchStock(); // 获取当前用户正在查询的股票代碼

    // 顯示 "Loading..." 提示
    if (container) {
        container.innerHTML = '<p>Loading...</p>';
    }

    // 取得今天的日期
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    // 計算過去三個月、六個月、九個月的日期
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(today.getMonth() - 3);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    const nineMonthsAgo = new Date();
    nineMonthsAgo.setMonth(today.getMonth() - 9);

    const threeMonthsAgoStr = threeMonthsAgo.toISOString().split('T')[0];
    const sixMonthsAgoStr = sixMonthsAgo.toISOString().split('T')[0];
    const nineMonthsAgoStr = nineMonthsAgo.toISOString().split('T')[0];

    // 計算未來三個月、六個月的日期
    const threeMonthsFuture = new Date();
    threeMonthsFuture.setMonth(today.getMonth() + 3);
    const sixMonthsFuture = new Date();
    sixMonthsFuture.setMonth(today.getMonth() + 6);

    const threeMonthsFutureStr = threeMonthsFuture.toISOString().split('T')[0];
    const sixMonthsFutureStr = sixMonthsFuture.toISOString().split('T')[0];

    // 如果使用者沒有填寫日期，自動設置日期範圍
    const fromDate = fromDateInput || nineMonthsAgoStr;
    const toDate = toDateInput || sixMonthsFutureStr;

    try {
        let allData = [];

        if (!fromDateInput && !toDateInput) {
            // 自動查詢過去9個月和未來6個月，每3個月查詢一次
            const pastApiUrl1 = `${BASE_URL}dividends-calendar?from=${nineMonthsAgoStr}&to=${sixMonthsAgoStr}`;
            const pastApiUrl2 = `${BASE_URL}dividends-calendar?from=${sixMonthsAgoStr}&to=${threeMonthsAgoStr}`;
            const pastApiUrl3 = `${BASE_URL}dividends-calendar?from=${threeMonthsAgoStr}&to=${todayStr}`;

            const futureApiUrl1 = `${BASE_URL}dividends-calendar?from=${todayStr}&to=${threeMonthsFutureStr}`;
            const futureApiUrl2 = `${BASE_URL}dividends-calendar?from=${threeMonthsFutureStr}&to=${sixMonthsFutureStr}`;

            // 並行請求多個時間段的數據
            const [pastResponse1, pastResponse2, pastResponse3, futureResponse1, futureResponse2] = await Promise.all([
                fetch(pastApiUrl1).then(res => res.json()),
                fetch(pastApiUrl2).then(res => res.json()),
                fetch(pastApiUrl3).then(res => res.json()),
                fetch(futureApiUrl1).then(res => res.json()),
                fetch(futureApiUrl2).then(res => res.json())
            ]);

            // 合併所有數據
            allData = [...pastResponse1, ...pastResponse2, ...pastResponse3, ...futureResponse1, ...futureResponse2];
        } else {
            // 查詢選定範圍的股息數據
            const apiUrl = `${BASE_URL}dividends-calendar?from=${fromDate}&to=${toDate}`;
            const response = await fetch(apiUrl);
            allData = await response.json();
        }

        // 過濾符合當前股票代碼的數據
        const filteredData = allData.filter(item => item.symbol.toUpperCase() === stockSymbol.toUpperCase());

        if (filteredData.length > 0) {
            display_stock_dividend_calendar(filteredData, container);
        } else {
            container.innerHTML = `<p>No dividend calendar data found for the stock ${stockSymbol} in the selected date range.</p>`;
        }
    } catch (error) {
        console.error('Error fetching stock dividend calendar data:', error);
        alert('Unable to fetch stock dividend data. Please try again later.');
    }
}

function display_stock_dividend_calendar(data, container) {
    stockSymbol = fetchStock();
    if (!data || data.length === 0) {
        container.innerHTML = '<p>No data available for the selected dates.</p>';
        return;
    }

    // 根據日期進行排序，從早到晚
    data.sort((a, b) => new Date(a.date) - new Date(b.date));

    let rows = {
        date: ['Date'],
        label: ['Label'],
        symbol: ['Symbol'],
        dividend: ['Dividend'],
        adjDividend: ['Adjusted Dividend'],
        declarationDate: ['Declaration Date'],
        recordDate: ['Record Date'],
        paymentDate: ['Payment Date']
    };

    // 填充行數據，並只添加符合輸入的股票代碼的行
    data.forEach(item => {
        rows.date.push(item.date || 'N/A');
        rows.label.push(item.label || 'N/A');
        rows.symbol.push(item.symbol || 'N/A');
        rows.dividend.push(item.dividend != null ? item.dividend : 'N/A');
        rows.adjDividend.push(item.adjDividend != null ? item.adjDividend : 'N/A');
        rows.declarationDate.push(item.declarationDate || 'N/A');
        rows.recordDate.push(item.recordDate || 'N/A');
        rows.paymentDate.push(item.paymentDate || 'N/A');
    });

    // 構建 HTML 表格，使用 white-space: nowrap; 防止內容換行
    let tableHtml = `
    <div style="display: flex; overflow-x: auto;">
        <div class="fixed-header-column">
            <table class="financial-table dividend-table">
                ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th></tr>`).join('')}
            </table>
        </div>
        <div class="scroll-right" style="overflow-x: auto;">
            <table class="financial-table dividend-table">
                ${Object.keys(rows).map(key => `<tr>${rows[key].slice(1).map(value => `
                <td>${value}</td>`).join('')}</tr>`).join('')}
            </table>
        </div>
    </div>
    `;

    container.innerHTML = tableHtml;
}

// Unified, company-specific calendar used by every regional stock workspace.
const companyCalendarState = new Map();

function marketCalendarPanelMarkup(region = 'US', initialView = 'events') {
    const suffix = region === 'US' ? '' : region;
    const eventsActive = initialView === 'events' ? ' active' : '';
    const dividendsActive = initialView === 'dividends' ? ' active' : '';
    return `
        <div class="section market-calendar-section" data-region="${region}" data-calendar-view="${initialView}">
            <div class="market-calendar-heading">
                <div><span class="market-eyebrow">COMPANY EVENTS</span><h2>公司行事曆</h2><p>財報公布、法說會與股利事件集中檢視</p></div>
                <div class="market-calendar-tabs" role="tablist" aria-label="行事曆類型">
                    <button class="market-calendar-tab${eventsActive}" type="button" onclick="switchCompanyCalendarView('${region}', 'events')">財報與法說會行事曆</button>
                    <button class="market-calendar-tab${dividendsActive}" type="button" onclick="switchCompanyCalendarView('${region}', 'dividends')">股利</button>
                </div>
            </div>
            <div class="market-calendar-controls">
                <label><span>起始日期</span><input type="date" id="marketCalendarFrom${suffix}"></label>
                <label><span>結束日期</span><input type="date" id="marketCalendarTo${suffix}"></label>
                <button class="market-calendar-refresh" type="button" onclick="loadCompanyCalendar('${region}')">更新行事曆</button>
            </div>
            <div id="marketCalendarContainer${suffix}" class="market-calendar-results" aria-live="polite"></div>
        </div>`;
}

function marketCalendarConfig(region = 'US') {
    if (region === 'US') {
        return { input: 'stockSymbol', output: 'outputSymbol', suffix: '', market: 'US' };
    }
    const config = REGIONAL_MARKET_WORKSPACES[region];
    return config ? { input: config.input, output: config.output, suffix: region, market: region } : null;
}

function marketCalendarSymbol(region = 'US') {
    const config = marketCalendarConfig(region);
    if (!config) return '';
    const output = document.getElementById(config.output);
    const selected = output?.dataset?.lastSymbol?.trim().toUpperCase();
    if (selected) return selected;
    const raw = document.getElementById(config.input)?.value?.trim().toUpperCase() || '';
    if (!raw) return '';
    if (region === 'JP') return raw.endsWith('.T') ? raw : `${raw}.T`;
    if (region === 'KR') return /\.(KS|KQ)$/.test(raw) ? raw : `${raw}.KS`;
    if (region === 'HK') return raw.endsWith('.HK') ? raw : `${raw.replace(/^0+(?=\d{4}$)/, '')}.HK`;
    if (region === 'CN') return /\.(SS|SZ)$/.test(raw) ? raw : `${raw}.${raw.startsWith('6') ? 'SS' : 'SZ'}`;
    return raw;
}

function marketCalendarEscape(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[char]);
}

function marketCalendarDate(value) {
    if (!value) return '日期未提供';
    const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
    if (Number.isNaN(date.getTime())) return marketCalendarEscape(value);
    return new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: 'short', day: 'numeric', weekday: 'short' }).format(date);
}

function marketCalendarNumber(value, options = {}) {
    if (value === null || value === undefined || value === '') return '—';
    const number = Number(value);
    if (!Number.isFinite(number)) return marketCalendarEscape(value);
    return new Intl.NumberFormat('en-US', options).format(number);
}

function ensureMarketCalendarDates(region = 'US') {
    const config = marketCalendarConfig(region);
    if (!config) return null;
    const fromInput = document.getElementById(`marketCalendarFrom${config.suffix}`);
    const toInput = document.getElementById(`marketCalendarTo${config.suffix}`);
    if (!fromInput || !toInput) return null;
    const today = new Date();
    const from = new Date(today);
    const to = new Date(today);
    from.setMonth(from.getMonth() - 15);
    to.setMonth(to.getMonth() + 9);
    const iso = date => date.toISOString().slice(0, 10);
    if (!fromInput.value) fromInput.value = iso(from);
    if (!toInput.value) toInput.value = iso(to);
    return { from: fromInput.value, to: toInput.value };
}

function companyCalendarEmpty(title, detail) {
    return `<div class="market-calendar-empty"><span>○</span><strong>${marketCalendarEscape(title)}</strong><p>${marketCalendarEscape(detail)}</p></div>`;
}

function renderCompanyCalendar(region = 'US') {
    const config = marketCalendarConfig(region);
    const state = companyCalendarState.get(region);
    const section = document.querySelector(`.market-calendar-section[data-region="${region}"]`);
    const container = document.getElementById(`marketCalendarContainer${config?.suffix || ''}`);
    if (!state || !section || !container) return;
    const view = section.dataset.calendarView || 'events';
    section.querySelectorAll('.market-calendar-tab').forEach((button, index) => {
        button.classList.toggle('active', (view === 'events' && index === 0) || (view === 'dividends' && index === 1));
    });

    if (view === 'dividends') {
        const dividends = Array.isArray(state.dividends) ? state.dividends : [];
        if (!dividends.length) {
            container.innerHTML = companyCalendarEmpty('此期間沒有股利事件', '部分海外公司不提供完整股利日期，可調整日期範圍後再查詢。');
            return;
        }
        container.innerHTML = `<div class="market-calendar-list">${dividends.map(item => `
            <article class="market-calendar-row">
                <time>${marketCalendarDate(item.date)}</time>
                <span class="market-event-badge dividend">股利</span>
                <div class="market-calendar-main"><strong>${marketCalendarEscape(item.label || `${item.symbol} 股利`)}</strong><small>除息日 · ${marketCalendarEscape(item.date || '—')}</small></div>
                <dl class="market-calendar-metrics">
                    <div><dt>每股股利</dt><dd>${marketCalendarNumber(item.adjDividend ?? item.dividend, { maximumFractionDigits: 6 })}</dd></div>
                    <div><dt>公告日</dt><dd>${marketCalendarEscape(item.declarationDate || '—')}</dd></div>
                    <div><dt>發放日</dt><dd>${marketCalendarEscape(item.paymentDate || '—')}</dd></div>
                </dl>
            </article>`).join('')}</div>`;
        return;
    }

    const events = [
        ...(Array.isArray(state.earnings) ? state.earnings.map(item => ({ ...item, eventType: 'earnings' })) : []),
        ...(Array.isArray(state.calls) ? state.calls.map(item => ({ ...item, eventType: 'call' })) : [])
    ].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    if (!events.length) {
        container.innerHTML = companyCalendarEmpty('此期間沒有財報或法說會資料', 'FMP 對部分海外股票沒有完整事件覆蓋，可拉長日期範圍查看歷史資料。');
        return;
    }
    container.innerHTML = `<div class="market-calendar-list">${events.map(item => {
        const isCall = item.eventType === 'call';
        const period = item.year && item.quarter ? `${item.year} Q${item.quarter}` : (item.fiscalDateEnding || '季度未提供');
        return `<article class="market-calendar-row">
            <time>${marketCalendarDate(item.date)}</time>
            <span class="market-event-badge ${isCall ? 'call' : 'earnings'}">${isCall ? '法說會' : '財報'}</span>
            <div class="market-calendar-main"><strong>${isCall ? `${marketCalendarEscape(period)} 法說會` : `${marketCalendarEscape(item.symbol)} ${item.eventBasis === 'filing' ? '財報申報' : '財報公布'}`}</strong><small>${isCall ? 'Earnings call transcript period' : item.eventBasis === 'filing' ? `實際申報日期 · 財務季度 ${marketCalendarEscape(item.fiscalDateEnding || '—')}` : `${marketCalendarEscape(item.time || '時間未定')} · 財務數字公布`}</small></div>
            ${isCall ? `<div class="market-calendar-period">${marketCalendarEscape(period)}</div>` : `<dl class="market-calendar-metrics"><div><dt>EPS</dt><dd>${marketCalendarNumber(item.epsActual, { maximumFractionDigits: 4 })}</dd></div><div><dt>預估 EPS</dt><dd>${marketCalendarNumber(item.epsEstimated, { maximumFractionDigits: 4 })}</dd></div><div><dt>營收</dt><dd>${marketCalendarNumber(item.revenueActual, { notation: 'compact', maximumFractionDigits: 2 })}</dd></div></dl>`}
        </article>`;
    }).join('')}</div>`;
}

function switchCompanyCalendarView(region, view) {
    const section = document.querySelector(`.market-calendar-section[data-region="${region}"]`);
    if (!section) return;
    section.dataset.calendarView = view;
    if (companyCalendarState.has(region)) renderCompanyCalendar(region);
    else loadCompanyCalendar(region, view);
}

async function loadCompanyCalendar(region = 'US', preferredView = null) {
    const config = marketCalendarConfig(region);
    const section = document.querySelector(`.market-calendar-section[data-region="${region}"]`);
    const container = document.getElementById(`marketCalendarContainer${config?.suffix || ''}`);
    if (!config || !section || !container) return;
    if (preferredView) section.dataset.calendarView = preferredView;
    const symbol = marketCalendarSymbol(region);
    if (!symbol) {
        container.innerHTML = companyCalendarEmpty('請先選擇股票', '在上方輸入股票代碼並完成查詢後，行事曆會自動載入。');
        return;
    }
    const range = ensureMarketCalendarDates(region);
    if (!range) return;
    container.innerHTML = '<div class="market-calendar-loading"><span></span><p>正在整理公司事件…</p></div>';
    const params = new URLSearchParams({ symbol, from: range.from, to: range.to, market: config.market });
    try {
        const response = await fetch(`${BASE_URL}company-calendar?${params.toString()}`);
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.error) throw new Error(data.error || `HTTP ${response.status}`);
        companyCalendarState.set(region, data);
        renderCompanyCalendar(region);
    } catch (error) {
        console.error('Company calendar load failed:', error);
        container.innerHTML = `<div class="market-inline-notice market-inline-warning"><strong>行事曆暫時無法載入</strong><small>${marketCalendarEscape(error.message)}</small></div>`;
    }
}

// Keep existing inline handlers working while routing all countries through one implementation.
async function fetchEarningsCallCalendar() { return loadCompanyCalendar('US', 'events'); }
async function fetch_stock_dividend_calendar() { return loadCompanyCalendar('US', 'dividends'); }
async function fetchJPEarningsCallCalendar() { return loadCompanyCalendar('JP', 'events'); }
async function fetchTWEarningsCallCalendar() { return loadCompanyCalendar('TW', 'events'); }
async function fetchEUEarningsCallCalendar() { return loadCompanyCalendar('EU', 'events'); }
async function fetchKREarningsCallCalendar() { return loadCompanyCalendar('KR', 'events'); }
async function fetchHKEarningsCallCalendar() { return loadCompanyCalendar('HK', 'events'); }
async function fetchCNEarningsCallCalendar() { return loadCompanyCalendar('CN', 'events'); }

function fetchData(apiUrl, callback, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '<p>Loading...</p>'; // 提供加载时的临时内容
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            if (!data || data.length === 0) {
                container.innerHTML = '<p>No data available.</p>';
                return;
            }
            callback(data, container);
        })
        .catch(error => {
            console.error('Error fetching data: ', error);
            container.innerHTML = '<p>Error loading data. Please check the console for more details.</p>';
        });
}

//////////////內部人交易/////////////////
function fetchInsiderTrades() {
    const apiKey = API_KEY; // 替換為你的 API 密鑰
    stockSymbol = fetchStock();
    const apiUrl = `${BASE_URL}insider-trading/search?symbol=${stockSymbol}&page=0`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('insiderTradesContainer');
            displayInsiderTrades(data, container);
        })
        .catch(error => {
            console.error('Error fetching data: ', error);
            const container = document.getElementById('insiderTradesContainer');
            container.innerHTML = '<tr><td colspan="11">Error loading data. Please check the console for more details.</td></tr>';
        });
}

function displayInsiderTrades(data, container) {
    if (!data || !Array.isArray(data) || data.length === 0) {
        container.innerHTML = '<p>No data available.</p>';
        return;
    }

    // 將資料根據 filingDate 由舊到新排序
    data.sort((a, b) => new Date(a.filingDate) - new Date(b.filingDate));

    let rows = {
        symbol: ['Symbol'],
        filingDate: ['Filing Date'],
        transactionDate: ['Transaction Date'],
        reportingName: ['Reporting Name'],
        transactionType: ['Transaction Type'],
        securitiesOwned: ['Securities Owned'],
        securitiesTransacted: ['Securities Transacted'],
        securityName: ['Security Name'],
        price: ['Price'],
        formType: ['Form Type'],
        link: ['Link']
    };

    // 填充行數據
    data.forEach(item => {
        rows.symbol.push(item.symbol || 'N/A');
        rows.filingDate.push(item.filingDate || 'N/A');
        rows.transactionDate.push(item.transactionDate || 'N/A');
        rows.reportingName.push(item.reportingName || 'N/A');
        rows.transactionType.push(item.transactionType || 'N/A');
        rows.securitiesOwned.push(item.securitiesOwned ? item.securitiesOwned.toLocaleString() : 'N/A');
        rows.securitiesTransacted.push(item.securitiesTransacted ? item.securitiesTransacted.toLocaleString() : 'N/A');
        rows.securityName.push(item.securityName || 'N/A');
        rows.price.push(item.price ? `$${item.price.toFixed(2)}` : 'N/A');
        rows.formType.push(item.formType || 'N/A');
        rows.link.push(item.link ? `<a class="styled-link" href="${item.link}" target="_blank">View Form</a>` : 'N/A');
    });

    // 構建 HTML 表格，使用 white-space: nowrap; 防止內容換行
    let tableHtml = `
    <div style="display: flex; overflow-x: auto;">
        <div class="fixed-header-column">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr><th>${rows[key][0]}</th></tr>`).join('')}
            </table>
        </div>
        <div class="scroll-right" style="overflow-x: auto;">
            <table class="financial-table">
                ${Object.keys(rows).map(key => `<tr>${rows[key].slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}
            </table>
        </div>
    </div>
    `;

    container.innerHTML = tableHtml;
}


////////////////////////////錄音檔轉文字/////////////////////////////
// let originalFileNames = {};
// let currentOriginalFileName = '';
// let pollingInterval;
//
// document.addEventListener("DOMContentLoaded", () => {
//     fetchFileList();
//     fetchTextFileList();
//     updateQueueLength();
//     setInterval(updateQueueLength, 5000); // 每5秒更新一次排程長度
// });
//
// function fetchFileList(newFileName = null) {
//     console.log("Get file list from server...");
//     fetch(`${baseUrl}/list_files`, {
//         method: 'GET',
//         mode: 'cors',
//         credentials: 'include'
//     })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Network response is abnormal ' + response.statusText);
//             }
//             return response.json();
//         })
//         .then(data => {
//             console.log("File list successfully obtained:", data);
//             const select = document.getElementById('ftpFileSelect');
//             if (!select) {
//                 console.error('Element with ID "ftpFileSelect" not found');
//                 return;
//             }
//             select.innerHTML = '';  // 清空之前的選項
//
//             if (data.files & data.files.length > 0) {
//
//                 // ======== 核心修改在此 ========
//                 // 使用 localeCompare 進行智能、語言感知的字串排序
//                 // 這會自動處理 數字 -> 字母 -> 中文 的順序
//                 const sortedFiles = data.files.sort((a, b) => {
//                     return a.original.localeCompare(b.original, 'zh-Hant');
//                 });
//                 // ============================
//
//                 sortedFiles.forEach(fileInfo => {
//                     const encodedFileName = fileInfo.encoded;
//                     const originalFileName = decodeURIComponent(fileInfo.original);
//                     originalFileNames[encodedFileName] = originalFileName;
//                     const option = document.createElement('option');
//                     option.value = encodedFileName;
//                     option.textContent = originalFileName;
//                     select.appendChild(option);
//                 });
//
//                 if (newFileName) {
//                     const newFileOption = Array.from(select.options).find(option => option.textContent === newFileName);
//                     if (newFileOption) {
//                         select.value = newFileOption.value;
//                     }
//                 } else {
//                     select.selectedIndex = 0;
//                 }
//             } else {
//                 const option = document.createElement('option');
//                 option.textContent = "No files available";
//                 option.disabled = true;
//                 select.appendChild(option);
//             }
//         })
//         .catch(error => {
//             console.error('Error getting file list:', error);
//             const uploadResult = document.getElementById('upload-result');
//             if (uploadResult) {
//                 uploadResult.innerText = 'An error occurred, please check the network connection or server status！\n' + error;
//             }
//         });
// }
//
// function extractDate(fileName) {
//     const datePattern = /\d{8}/;
//     const match = fileName.match(datePattern);
//     if (match) {
//         const dateString = match[0];
//         return new Date(
//             parseInt(dateString.substring(0, 4), 10),
//             parseInt(dateString.substring(4, 6), 10) - 1,
//             parseInt(dateString.substring(6, 8), 10)
//         );
//     }
//     return new Date(0);
// }
//
// function fetchTextFileList(newTextFileName = null, isNewFile = false) {
//     console.log("Get a list of text files from the server...");
//     fetch(`${baseUrl}/list_text_files`, {
//         method: 'GET',
//         mode: 'cors',
//         credentials: 'include'
//     })
//         .then(response => response.json())
//         .then(data => {
//             console.log("Text file list successfully obtained:", data);
//             const select = document.getElementById('textFileSelect');
//             if (!select) return;
//             select.innerHTML = '';
//
//             // 【修改後】將所有檔案（包括新檔案和舊檔案）放在一個集合中，以防止重複
//             const allFiles = new Map();
//
//             // 如果有新檔案，先將它加入
//             if (newTextFileName & isNewFile) {
//                 allFiles.set(newTextFileName, encodeURIComponent(newTextFileName));
//             }
//
//             // 將從伺服器獲取的檔案列表也加入
//             if (Array.isArray(data.files)) {
//                 data.files.forEach(fileInfo => {
//                     // 直接使用解碼後的原始檔名，不再猜測
//                     const originalFileName = decodeURIComponent(fileInfo.original);
//                     allFiles.set(originalFileName, encodeURIComponent(originalFileName));
//                 });
//             }
//
//             // 根據 Map 來生成下拉選單選項
//             if (allFiles.size > 0) {
//                 allFiles.forEach((encodedName, originalName) => {
//                     const option = document.createElement('option');
//                     option.value = encodedName;
//                     option.textContent = originalName;
//                     select.appendChild(option);
//                 });
//
//                 // 如果有新檔案，預設選中它
//                 if (newTextFileName & isNewFile) {
//                     select.value = encodeURIComponent(newTextFileName);
//                 } else {
//                     select.selectedIndex = 0;
//                 }
//             } else {
//                 const option = document.createElement('option');
//                 option.textContent = "No files available";
//                 option.disabled = true;
//                 select.appendChild(option);
//             }
//         })
//         .catch(error => {
//             console.error('獲取文字文件列表時出錯:', error);
//         });
// }
//
// function showAlert(message) {
//     const alertBox = document.createElement('div');
//     alertBox.className = 'alert';
//     alertBox.innerHTML = `${message}<span class="closebtn" onclick="this.parentElement.style.display='none';">&times;</span>`;
//     document.body.appendChild(alertBox);
//
//     setTimeout(() => {
//         alertBox.style.display = 'none';
//     }, 5000);
// }
//
// function uploadToFTP() {
//     const fileInput = document.getElementById('audioFile');
//     const file = fileInput.files[0];
//
//     if (!file) {
//         showAlert('Please select a file！');
//         return;
//     }
//
//     const formData = new FormData();
//     formData.append('file', file);
//     formData.append('originalFileName', file.name);
//
//     const uploadProgressContainer = document.getElementById('upload-progress-container');
//     const uploadProgressBar = document.getElementById('upload-progress-bar');
//     const uploadProgressText = document.getElementById('upload-progress-text');
//
//     uploadProgressContainer.style.display = 'block';
//     uploadProgressText.style.display = 'block';
//
//     const xhr = new XMLHttpRequest();
//     xhr.open('POST', `${baseUrl}/upload_to_ftp`, true);
//
//     xhr.upload.onprogress = function (event) {
//         if (event.lengthComputable) {
//             const percentComplete = (event.loaded / event.total) * 100;
//             uploadProgressBar.style.width = `${percentComplete}%`;
//             uploadProgressText.textContent = `File uploading... ${Math.round(percentComplete)}%`;
//         }
//     };
//
//     xhr.onload = function () {
//         uploadProgressContainer.style.display = 'none';
//         uploadProgressText.style.display = 'none';
//         if (xhr.status === 200) {
//             const response = JSON.parse(xhr.responseText);
//             showAlert(response.message || 'The file has been successfully uploaded to the server');
//             const newFileName = file.name;
//             fetchFileList(newFileName);
//             fileInput.value = '';
//         } else if (xhr.status === 503) {
//             showAlert('Another conversion process is in progress, please try again later');
//         } else {
//             const response = JSON.parse(xhr.responseText);
//             showAlert('Upload failed, please try again！' + (response.error ? '<br>' + response.error : ''));
//         }
//     };
//
//     xhr.onerror = function () {
//         uploadProgressContainer.style.display = 'none';
//         uploadProgressText.style.display = 'none';
//         showAlert('Upload failed, please try again！');
//     };
//
//     xhr.send(formData);
// }
//
// function transcribeFromFTP() {
//     const select = document.getElementById('ftpFileSelect');
//     const encodedFilename = select.value;
//
//     const buttonContainer = document.getElementById('buttonContainer');
//     buttonContainer.style.display = 'none';
//
//     currentOriginalFileName = originalFileNames[encodedFilename];
//
//     if (!encodedFilename) {
//         showAlert('Please select a file！');
//         return;
//     }
//
//     clearPreviousResult();
//     document.getElementById('transcription-progress-container').style.display = 'block';
//     document.getElementById('transcription-status').textContent = 'Submitting transcription request...';
//
//     fetch(`${baseUrl}/transcribe_from_ftp`, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ filename: encodedFilename })
//     })
//         .then(response => {
//             if (response.status === 202) {
//                 // showAlert('轉檔已加入排程，請稍後...');
//                 document.getElementById('transcription-status').textContent = 'The conversion has been scheduled, please wait....';
//                 startPolling(encodedFilename);
//                 return { message: 'Already added to schedule queue' };
//             } else if (response.status === 503) {
//                 showAlert('The server is busy, please try again later');
//             } else if (!response.ok) {
//                 throw new Error('Server error, please try again later');
//             }
//             return response.json();
//         })
//         .then(data => {
//             if (data.message === 'Already added to schedule queue') {
//                 showAlert(data.message);
//                 document.getElementById('transcription-status').textContent = 'The conversion has been scheduled, please wait....';
//                 startPolling(encodedFilename);
//             } else if (data.text) {
//                 displayTranscription(data);
//                 fetchTextFileList(currentOriginalFileName, true);
//             } else {
//                 throw new Error('Expected response data not received');
//             }
//         })
//         .catch(error => {
//             document.getElementById('transcription-progress-container').style.display = 'none';
//             console.error('Transcription error:', error);
//             showAlert(error.message || 'An error occurred during transcription, please try again！');
//         });
// }
//
// function startPolling(encodedFilename) {
//     const statusElement = document.getElementById('transcription-status');
//     statusElement.textContent = 'Tasks are being queued, please wait....';
//
//     if (pollingInterval) {
//         clearInterval(pollingInterval);
//     }
//
//     pollingInterval = setInterval(() => {
//         fetch(`${baseUrl}/check_transcription_status`, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({ filename: encodedFilename })
//         })
//             .then(response => {
//                 if (!response.ok) {
//                     // 如果伺服器回傳錯誤 (例如 404, 500)，也停止輪詢
//                     throw new Error(`Server responded with status: ${response.status}`);
//                 }
//                 return response.json();
//             })
//             .then(data => {
//                 if (data.status === 'completed') {
//                     clearInterval(pollingInterval);
//                     statusElement.textContent = 'Transcription completed';
//
//                     if (data.result) {
//                         displayTranscription({ text: data.result });
//                         // 【修改後】直接使用後端回傳的、正確的逐字稿檔名 (transcriptFilename)
//                         // 這樣就能確保文字檔列表更新為正確的檔名 (例如 ...memo.txt)
//                         fetchTextFileList(data.transcriptFilename, true);
//                         fetchPdfFileList(data.pdfFilename);
//                     } else {
//                         showAlert('Transcription completed, but no result was returned.');
//                     }
//
//                 } else if (data.status === 'in_progress') {
//                     statusElement.textContent = 'Transcription in progress...';
//                 } else if (data.status === 'queued') {
//                     statusElement.textContent = 'The task is still in the queue, please wait....';
//                 } else if (data.status === 'error') {
//                     clearInterval(pollingInterval);
//                     const errorMessage = data.error || 'An unknown error occurred during transcription.';
//                     statusElement.textContent = `Error: ${errorMessage}`;
//                     showAlert(`Transcription failed: ${errorMessage}`);
//                 }
//             })
//             .catch(error => {
//                 clearInterval(pollingInterval);
//                 console.error('An error occurred while checking status:', error);
//                 showAlert('An error occurred while checking the transcription status, please check the results manually later.');
//                 statusElement.textContent = 'Status check failed';
//             });
//     }, 5000); // 每5秒检查一次
// }
//
// function clearPreviousResult() {
//     const container = document.getElementById('transcriptionResult');
//     container.innerHTML = '';
//
//     document.getElementById('readMoreBtn').classList.add('hidden');
//     document.getElementById('readLessBtn').classList.add('hidden');
//     container.style.maxHeight = '200px';
// }
//
// function displayTranscription(data) {
//     const container = document.getElementById('transcriptionResult');
//     const buttonContainer = document.getElementById('buttonContainer');
//     const readMoreBtn = document.getElementById('readMoreBtn');
//     const readLessBtn = document.getElementById('readLessBtn');
//     const copyBtn = document.getElementById('copyBtn');
//
//     container.innerHTML = '';
//
//     if (data.text) {
//         const transcriptionText = data.text.replace(/\n/g, '<br>');
//         container.innerHTML = `<p>${transcriptionText}</p>`;
//
//         copyBtn.onclick = function() {
//             copyToClipboard(data.text);
//         };
//
//         buttonContainer.style.display = 'flex';
//
//         if (container.scrollHeight > 200) {
//             readMoreBtn.classList.remove('hidden');
//             readLessBtn.classList.add('hidden');
//         } else {
//             readMoreBtn.classList.add('hidden');
//             readLessBtn.classList.add('hidden');
//         }
//     } else {
//         container.innerHTML = '<p>No transcription content</p>';
//         buttonContainer.style.display = 'none';
//     }
//
//     document.getElementById('transcription-progress-container').style.display = 'none';
//     // 注意：這裡已經沒有那行 .style.display = 'block' 的程式碼了
// }
//
// function toggleReadMore() {
//     const container = document.getElementById('transcriptionResult');
//     const readMoreBtn = document.getElementById('readMoreBtn');
//     const readLessBtn = document.getElementById('readLessBtn');
//
//     if (readMoreBtn.classList.contains('hidden')) {
//         container.style.maxHeight = '200px';  // 设置最大高度以便显示 "Read More"
//         readMoreBtn.classList.remove('hidden');
//         readLessBtn.classList.add('hidden');
//     } else {
//         container.style.maxHeight = 'none';  // 移除最大高度限制以显示全部文本
//         readMoreBtn.classList.add('hidden');
//         readLessBtn.classList.remove('hidden');
//     }
// }
//
// function copyToClipboard(text) {
//     const textarea = document.createElement('textarea');
//     textarea.value = text;
//     document.body.appendChild(textarea);
//     textarea.select();
//     try {
//         document.execCommand('copy');
//         showAlert('Text copied to clipboard');
//     } catch (err) {
//         console.error('Failed to copy text', err);
//         showAlert('Failed to copy text');
//     }
//     document.body.removeChild(textarea);
// }
//
// function downloadTextFile() {
//     const select = document.getElementById('textFileSelect');
//     const encodedFileName = select.value; // 直接使用這個編碼過的檔名
//     if (!encodedFileName) {
//         alert('Please select a text file!');
//         return;
//     }
//
//     // 直接將編碼後的檔名用於 URL
//     const downloadUrl = `${baseUrl}/download_text_file/${encodedFileName}`;
//
//     console.log("Starting file download:", downloadUrl);
//
//     fetch(downloadUrl, {
//         method: 'GET',
//         mode: 'cors',
//         credentials: 'include'
//     })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Network response was not ok: ' + response.statusText);
//             }
//             return response.blob();
//         })
//         .then(blob => {
//             console.log("File downloaded successfully, processing Blob data...");
//             const downloadLink = document.createElement('a');
//             downloadLink.href = URL.createObjectURL(blob);
//             // download 屬性需要的是給使用者看的、未編碼的檔名
//             downloadLink.download = decodeURIComponent(encodedFileName);
//             document.body.appendChild(downloadLink);
//             downloadLink.click();
//             document.body.removeChild(downloadLink);
//         })
//         .catch(error => {
//             console.error('Error downloading file:', error);
//             alert('Download failed, please check network connection or server status!\n' + error);
//         });
// }
//
// function updateQueueLength() {
//     fetch(`${baseUrl}/queue_length`, {
//         method: 'GET',
//         mode: 'cors',
//         credentials: 'include'
//     })
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error('Network response was not ok ' + response.statusText);
//             }
//             return response.json();
//         })
//         .then(data => {
//             const queueLengthElement = document.getElementById('queueLength');
//             queueLengthElement.innerText = data.queueLength;
//         })
//         .catch(error => {
//             // console.error('Error fetching queue length:', error);
//         });
// }
//
// function fetchPdfFileList(newPdfFileName = null) {
//     console.log("Get a list of PDF files from the server...");
//     fetch(`${baseUrl}/list_pdf_files`)
//         .then(response => response.json())
//         .then(data => {
//             const select = document.getElementById('pdfFileSelect');
//             if (!select) return;
//             select.innerHTML = '';
//
//             if (data.files & data.files.length > 0) {
//                 data.files.forEach(fileInfo => {
//                     const option = document.createElement('option');
//                     option.value = fileInfo.encoded;
//                     option.textContent = fileInfo.original;
//                     select.appendChild(option);
//                 });
//
//                 if (newPdfFileName) {
//                     const encodedName = encodeURIComponent(newPdfFileName);
//                     select.value = encodedName;
//                 } else {
//                     select.selectedIndex = 0;
//                 }
//             } else {
//                 const option = document.createElement('option');
//                 option.textContent = "No PDF reports available";
//                 option.disabled = true;
//                 select.appendChild(option);
//             }
//         })/**/
//         .catch(error => console.error('Error getting PDF file list:', error));
// }
//
// function downloadPdfFile() {
//     const select = document.getElementById('pdfFileSelect');
//     const encodedFileName = select.value;
//     if (!encodedFileName) {
//         alert('Please select a PDF report!');
//         return;
//     }
//
//     const downloadUrl = `${baseUrl}/download_pdf_file/${encodedFileName}`;
//     console.log("Starting PDF download:", downloadUrl);
//
//     // 透過創建一個隱藏的連結來觸發下載
//     const downloadLink = document.createElement('a');
//     downloadLink.href = downloadUrl;
//     downloadLink.download = decodeURIComponent(encodedFileName); // 提示瀏覽器下載的檔名
//     document.body.appendChild(downloadLink);
//     downloadLink.click();
//     document.body.removeChild(downloadLink);
// }

/* ==========================================================================
   AI Deep Dive (深度個股透視) 模組
   ========================================================================== */

// 全局變數：用來暫存目前的分析數據，供聊天室使用 (RAG Context)
window.currentDeepDiveData = null;
window.currentReportContent = "";
window.deepDiveChartInstances = {};
window.chatHistory = [];

function openDeepDiveModal() {
    document.getElementById('deep-dive-modal').style.display = 'block';
    const contentDiv = document.querySelector('.dd-content.scrollable-content');
    if (contentDiv) contentDiv.scrollTop = 0;
}

function closeDeepDiveModal() {
    document.getElementById('deep-dive-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ✅ 支援 suffix 參數 (例如 '-main')
function setDeepDiveMarket(market) {
    const container = document.getElementById('main-deep-dive-container');
    if (!container) return;
    const next = market === 'TW' ? 'TW' : 'US';
    container.dataset.researchMarket = next;
    const taiwan = next === 'TW';
    document.getElementById('dd-workspace-title').textContent = taiwan ? '台股研究工作台' : '美股研究工作台';
    document.getElementById('dd-market-description').textContent = taiwan
        ? '以台股最新財報為主，對照多季趨勢與本地研究 memo。'
        : '整合美股最新財報、法說會逐字稿與市場資料，產出研究報告。';
    document.getElementById('dd-symbol-label').textContent = taiwan ? '台股股票代碼' : '美股股票代碼';
    document.getElementById('dd-market-hint').textContent = taiwan
        ? '輸入四位代碼；自動辨識上市／上櫃。可用的 Synology memo 會標示來源。'
        : '以最新季度財報與法說會逐字稿為主，並參照歷史資料。';
    const button = document.getElementById('dd-market-switch');
    button.innerHTML = taiwan ? '切換至美股 <span aria-hidden="true">→</span>' : '切換至台股 <span aria-hidden="true">→</span>';
    button.setAttribute('aria-label', taiwan ? '切換至美股研究' : '切換至台股研究');
    button.onclick = () => setDeepDiveMarket(taiwan ? 'US' : 'TW');
    const input = document.getElementById('dd-stock-input');
    input.value = '';
    input.placeholder = taiwan ? '輸入台股代號或公司名稱，例如 2330、台積電' : '輸入美股代號或公司名稱，例如 AAPL、Apple';
    const suggestions = document.getElementById('dd-suggestions');
    suggestions.innerHTML = '';
    suggestions.classList.remove('active');
    const report = document.getElementById('dd-report-container');
    if (report) report.innerHTML = '';
    const main = document.getElementById('dd-main-content');
    if (main) {
        main.style.display = 'none';
        main.classList.remove('dd-cached-view');
    }
    const cachedNote = document.getElementById('dd-cached-report-note');
    if (cachedNote) cachedNote.hidden = true;
    const empty = document.getElementById('dd-empty-state');
    if (empty) empty.style.display = 'block';
    const loading = document.getElementById('dd-loading-screen');
    if (loading) loading.style.display = 'none';
    window.currentDeepDiveData = null;
    window.currentReportContent = null;
    window.currentTaiwanHistoryId = null;
    if (taiwan) {
        const newsQuery = document.getElementById('dd-taiwan-news-query');
        if (newsQuery) newsQuery.value = '';
        const newsReset = document.getElementById('dd-taiwan-news-reset');
        if (newsReset) newsReset.hidden = true;
        loadTaiwanHistory(true);
        loadTaiwanNewsPreview();
    } else {
        loadUSHistory();
    }
}

let usHistoryPage = 0;
async function loadUSHistory(reset = true) {
    const list = document.getElementById('dd-us-history-list');
    const count = document.getElementById('dd-us-history-count');
    const expand = document.getElementById('dd-us-history-expand');
    const container = document.getElementById('main-deep-dive-container');
    if (!list || !count || !expand || container?.dataset.researchMarket !== 'US') return;
    const page = reset ? 1 : usHistoryPage + 1;
    if (reset) {
        list.textContent = '正在載入過往研究…';
        list.classList.remove('is-expanded');
    }
    expand.disabled = true;
    try {
        const apiRoot = typeof baseUrl !== 'undefined' ? baseUrl : '';
        const response = await fetch(`${apiRoot}/api/history/list?market=US&page=${page}`, {cache: 'no-store'});
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const records = await response.json();
        if (!Array.isArray(records)) throw new Error('紀錄格式不正確');
        if (container.dataset.researchMarket !== 'US') return;
        if (reset) list.replaceChildren();
        if (!records.length && reset) list.textContent = '目前尚無美股分析紀錄。';
        for (const item of records) {
            const row = document.createElement('div');
            row.className = 'dd-taiwan-history-row';
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'dd-taiwan-history-item';
            const symbol = document.createElement('strong');
            symbol.textContent = item.symbol || '未提供代碼';
            const date = document.createElement('time');
            date.textContent = `${item.date}（台灣時間）`;
            const arrow = document.createElement('span');
            arrow.textContent = '閱讀報告 →';
            button.append(symbol, date, arrow);
            button.addEventListener('click', () => restoreFromHistory(item.id));
            row.appendChild(button);
            list.appendChild(row);
        }
        usHistoryPage = page;
        const rows = list.querySelectorAll('.dd-taiwan-history-row');
        count.textContent = rows.length ? `已載入 ${rows.length} 筆 · 點擊展開／收合` : '點擊展開／收合';
        expand.hidden = list.classList.contains('is-expanded') ? records.length < 30 : rows.length <= 3;
        expand.textContent = list.classList.contains('is-expanded') ? '載入更早紀錄' : `顯示更多研究（${rows.length} 筆）`;
    } catch (error) {
        if (reset) list.textContent = '暫時無法載入研究紀錄，請稍後重試。';
        console.error('US history load failed:', error);
    } finally {
        expand.disabled = false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const expand = document.getElementById('dd-us-history-expand');
    expand?.addEventListener('click', () => {
        const list = document.getElementById('dd-us-history-list');
        if (!list.classList.contains('is-expanded')) {
            list.classList.add('is-expanded');
            expand.textContent = '載入更早紀錄';
        } else {
            loadUSHistory(false);
        }
    });
    loadUSHistory(true);
});

let taiwanHistoryPage = 0;
function updateTaiwanHistoryControls() {
    const list = document.getElementById('dd-taiwan-history-list');
    const count = document.getElementById('dd-taiwan-history-count');
    const expand = document.getElementById('dd-taiwan-history-expand');
    if (!list || !count || !expand) return;
    const rows = list.querySelectorAll('.dd-taiwan-history-row');
    count.textContent = rows.length ? `已載入 ${rows.length} 筆 · 點擊展開／收合` : '點擊展開／收合';
    expand.hidden = rows.length <= 3;
    expand.textContent = list.classList.contains('is-expanded') ? '收起至最近 3 筆' : `顯示更多研究（${rows.length} 筆）`;
}

document.addEventListener('DOMContentLoaded', () => {
    const expand = document.getElementById('dd-taiwan-history-expand');
    expand?.addEventListener('click', () => {
        document.getElementById('dd-taiwan-history-list')?.classList.toggle('is-expanded');
        updateTaiwanHistoryControls();
    });
    document.getElementById('dd-taiwan-news-full')?.addEventListener('click', () => {
        // Reuse the existing cross-domain workspace login flow in the main navigation.
        document.querySelector('.workspace-nav nav a[href="/workspace/news-center"]')?.click();
    });
    document.getElementById('dd-taiwan-news-search')?.addEventListener('submit', event => {
        event.preventDefault();
        const query = document.getElementById('dd-taiwan-news-query')?.value.trim() || '';
        document.getElementById('dd-taiwan-news-reset').hidden = !query;
        loadTaiwanNewsPreview(query);
    });
    document.getElementById('dd-taiwan-news-reset')?.addEventListener('click', () => {
        document.getElementById('dd-taiwan-news-query').value = '';
        document.getElementById('dd-taiwan-news-reset').hidden = true;
        loadTaiwanNewsPreview();
    });
});

let taiwanNewsRequestId = 0;
async function loadTaiwanNewsPreview(query = '') {
    const list = document.getElementById('dd-taiwan-news-list');
    const container = document.getElementById('main-deep-dive-container');
    if (!list || container?.dataset.researchMarket !== 'TW') return;
    const requestId = ++taiwanNewsRequestId;
    list.textContent = query ? `正在搜尋「${query}」的已保存新聞…` : '正在讀取新聞中心的已保存消息…';
    try {
        const params = query ? `?q=${encodeURIComponent(query)}` : '';
        const response = await fetch(`${baseUrl}/api/taiwan_research_news${params}`, {cache: 'no-store'});
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const payload = await response.json();
        if (!Array.isArray(payload.articles)) throw new Error('新聞格式不正確');
        if (requestId !== taiwanNewsRequestId || container.dataset.researchMarket !== 'TW') return;
        list.replaceChildren();
        if (!payload.articles.length) {
            list.textContent = query ? `找不到「${query}」相關的已保存新聞。` : '目前沒有已保存的新聞；可到新聞中心查看來源狀態。';
            return;
        }
        for (const item of payload.articles) {
            const card = document.createElement('article');
            card.className = 'dd-taiwan-news-card';
            const meta = document.createElement('div');
            meta.className = 'dd-taiwan-news-meta';
            const time = item.published_at ? new Date(item.published_at) : null;
            const published = time && !Number.isNaN(time.getTime())
                ? time.toLocaleString('zh-TW', {timeZone: 'Asia/Taipei', hour12: false}) : '時間未提供';
            meta.textContent = [item.priority_category, item.provider, published].filter(Boolean).join(' · ');
            const title = document.createElement('h5');
            title.textContent = item.title || '未提供標題';
            const summary = document.createElement('p');
            summary.textContent = (item.summary || '來源未提供摘要。').slice(0, 200);
            card.append(meta, title, summary);
            let url;
            try { url = new URL(item.url); } catch (_) { /* No verified source link. */ }
            if (url && ['http:', 'https:'].includes(url.protocol)) {
                const link = document.createElement('a');
                link.href = url.href;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = '查看原始來源 ↗';
                card.appendChild(link);
            }
            list.appendChild(card);
        }
    } catch (error) {
        if (requestId === taiwanNewsRequestId && container.dataset.researchMarket === 'TW') {
            list.textContent = '新聞摘要暫時無法載入；完整內容仍可從新聞中心查看。';
        }
        console.error('Taiwan news preview failed:', error);
    }
}

async function loadTaiwanHistory(reset = true) {
    const list = document.getElementById('dd-taiwan-history-list');
    const more = document.getElementById('dd-taiwan-history-more');
    const container = document.getElementById('main-deep-dive-container');
    if (!list || !more || container?.dataset.researchMarket !== 'TW') return;
    const page = reset ? 1 : taiwanHistoryPage + 1;
    if (reset) {
        list.textContent = '正在載入過往研究…';
        list.classList.remove('is-expanded');
        more.hidden = true;
    }
    more.disabled = true;
    try {
        const apiRoot = typeof baseUrl !== 'undefined' ? baseUrl : '';
        const response = await fetch(`${apiRoot}/api/history/list?market=TW&page=${page}`, {cache: 'no-store'});
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const records = await response.json();
        if (!Array.isArray(records)) throw new Error('紀錄格式不正確');
        if (container.dataset.researchMarket !== 'TW') return;
        if (reset) list.replaceChildren();
        const taiwanRecords = records.filter(item => /^[1-9]\d{3}(?:\.(?:TW|TWO))?$/.test(item.symbol || ''));
        const legacyTaiwanNames = {'6257': '矽格', '6223': '旺矽', '1727': '中華化',
            '2351': '順德', '2330': '台積電', '3167': '大量'};
        if (!taiwanRecords.length && reset) list.textContent = '目前尚無台股分析紀錄。';
        for (const item of taiwanRecords) {
            const row = document.createElement('div');
            row.className = 'dd-taiwan-history-row';
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'dd-taiwan-history-item';
            const symbol = document.createElement('strong');
            item.company_name = item.company_name || legacyTaiwanNames[item.symbol.split('.')[0]] || '';
            symbol.textContent = [item.symbol, item.company_name].filter(Boolean).join(' · ');
            const date = document.createElement('time');
            date.textContent = `${item.date}（台灣時間）`;
            const arrow = document.createElement('span');
            arrow.textContent = '閱讀報告 →';
            button.append(symbol, date, arrow);
            button.addEventListener('click', () => restoreTaiwanHistory(item.id));
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'dd-taiwan-history-delete';
            remove.textContent = '刪除';
            remove.setAttribute('aria-label', `刪除 ${symbol.textContent} 於 ${item.date} 的報告`);
            remove.addEventListener('click', () => deleteTaiwanHistory(item, row));
            row.append(button, remove);
            list.appendChild(row);
        }
        taiwanHistoryPage = page;
        more.hidden = records.length < 30;
        updateTaiwanHistoryControls();
    } catch (error) {
        if (reset) list.textContent = '暫時無法載入研究紀錄，請稍後重試。';
        console.error('Taiwan history load failed:', error);
    } finally {
        more.disabled = false;
    }
}

async function deleteTaiwanHistory(item, row) {
    const label = [item.symbol, item.company_name].filter(Boolean).join(' · ');
    if (!window.confirm(`確定刪除 ${label}（${item.date}）這筆歷史報告？刪除後無法復原。`)) return;
    const token = localStorage.getItem('authToken');
    if (!token) {
        alert('請先登入，才能刪除歷史報告。');
        return;
    }
    const button = row.querySelector('.dd-taiwan-history-delete');
    button.disabled = true;
    try {
        const apiRoot = typeof baseUrl !== 'undefined' ? baseUrl : '';
        const response = await fetch(`${apiRoot}/api/history/${encodeURIComponent(item.id)}/delete`, {
            method: 'POST',
            body: new URLSearchParams({token})
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.error || `HTTP ${response.status}`);
        }
        row.remove();
        updateTaiwanHistoryControls();
        if (!document.querySelector('#dd-taiwan-history-list .dd-taiwan-history-row')) {
            document.getElementById('dd-taiwan-history-list').textContent = '目前尚無台股分析紀錄。';
        }
        if (window.currentTaiwanHistoryId === item.id) {
            window.currentTaiwanHistoryId = null;
            setDeepDiveMarket('TW');
        }
    } catch (error) {
        alert(`刪除失敗：${error.message}`);
        button.disabled = false;
    }
}

async function restoreTaiwanHistory(historyId) {
    const list = document.getElementById('dd-taiwan-history-list');
    try {
        const apiRoot = typeof baseUrl !== 'undefined' ? baseUrl : '';
        const response = await fetch(`${apiRoot}/api/history/${encodeURIComponent(historyId)}`, {cache: 'no-store'});
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const item = await response.json();
        if (!/^[1-9]\d{3}(?:\.(?:TW|TWO))?$/.test(item.symbol || '') || !item.report) {
            throw new Error('這筆不是可還原的台股研究報告');
        }
        setDeepDiveMarket('TW');
        document.getElementById('dd-stock-input').value = item.symbol;
        const main = document.getElementById('dd-main-content');
        const empty = document.getElementById('dd-empty-state');
        const note = document.getElementById('dd-cached-report-note');
        const report = document.getElementById('dd-report-container');
        window.currentDeepDiveData = item.raw_data || {};
        window.currentReportContent = item.report;
        window.currentTaiwanHistoryId = item.id;
        if (empty) empty.style.display = 'none';
        if (main) {
            main.classList.add('dd-cached-view');
            main.style.display = 'block';
        }
        if (note) {
            const description = document.createElement('span');
            description.textContent = `歷史報告快照 · ${item.date || '時間未記錄'}（台灣時間） · 未重新呼叫 FMP 或 AI；內容反映當時的資料。`;
            const back = document.createElement('button');
            back.type = 'button';
            back.textContent = '返回過往研究';
            back.addEventListener('click', () => setDeepDiveMarket('TW'));
            note.replaceChildren(description, back);
            delete note.dataset.priceBackfilled;
            note.hidden = false;
        }
        renderCachedTaiwanReport(item.report, report);
        if (typeof renderPremiumWidgets === 'function') renderPremiumWidgets(item.raw_data);
        window.deepDiveChartInstances = window.deepDiveChartInstances || {};
        const chartTasks = [
            ['dd-valuation-chart', drawValuationChart(item.symbol)],
            ['dd-financial-chart', drawMarginsChart(item.symbol)],
            ['dd-growth-chart', drawGrowthChart(item.symbol)],
            ['dd-cashflow-chart', drawCashflowChart(item.symbol)],
            ['dd-tech-chart', drawTechChart(item.symbol)],
            ['dd-solvency-chart', drawSolvencyChart(item.symbol)],
            ['dd-efficiency-chart', drawEfficiencyChart(item.symbol)]
        ];
        const chartResults = await Promise.allSettled(chartTasks.map(([, task]) => task));
        chartResults.forEach((result, index) => {
            const canvas = document.getElementById(chartTasks[index][0]);
            if (!canvas) return;
            canvas.parentElement?.querySelectorAll('.no-data-msg').forEach(message => message.remove());
            canvas.style.display = result.status === 'fulfilled' ? '' : 'none';
            if (result.status === 'rejected') {
                const message = document.createElement('div');
                message.className = 'no-data-msg';
                message.textContent = '這筆歷史報告未保存此圖表所需數據。';
                canvas.parentElement?.appendChild(message);
            }
        });
        if (typeof attachChartClickListeners === 'function') attachChartClickListeners();
        main?.scrollIntoView({behavior: 'smooth', block: 'start'});
    } catch (error) {
        console.error('Taiwan history restore failed:', error);
        if (list) list.textContent = `無法載入這筆報告：${error.message}`;
    }
}

function normalizeReportEmphasis(markdown) {
    // CommonMark does not close ** after punctuation when CJK text follows immediately.
    // Add a separator without changing the saved report or its meaning.
    return String(markdown || '').replace(/(\*\*[^*\r\n]+[：。；，、!?！？]\*\*)(?=\S)/g, '$1 ');
}

function renderCachedTaiwanReport(markdown, container) {
    if (!container) return;
    const parsed = new DOMParser().parseFromString(marked.parse(normalizeReportEmphasis(markdown)), 'text/html');
    const allowed = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'STRONG', 'EM',
        'B', 'I', 'UL', 'OL', 'LI', 'PRE', 'CODE', 'BLOCKQUOTE', 'TABLE', 'THEAD',
        'TBODY', 'TR', 'TH', 'TD', 'HR', 'BR', 'A']);
    [...parsed.body.querySelectorAll('*')].reverse().forEach(element => {
        if (!allowed.has(element.tagName)) {
            element.replaceWith(parsed.createTextNode(element.textContent || ''));
            return;
        }
        const href = element.tagName === 'A' ? element.getAttribute('href') : null;
        for (const attribute of [...element.attributes]) element.removeAttribute(attribute.name);
        if (element.tagName === 'A') {
            if (href && /^https?:\/\//i.test(href)) {
                element.setAttribute('href', href);
                element.setAttribute('target', '_blank');
                element.setAttribute('rel', 'noopener noreferrer');
            }
        }
    });
    container.replaceChildren(...parsed.body.childNodes);
}

function triggerTaiwanAnalysis(symbol) {
    setDeepDiveMarket('TW');
    document.getElementById('dd-stock-input').value = symbol;
    runDeepDive();
}

async function runDeepDive(event) {
    // 1. 防止表單重整與基礎檢查
    if (event) {
        event.preventDefault();
    }

    const briefingSection = document.getElementById('daily-briefing-section');
    if (briefingSection) briefingSection.style.display = 'none';

    const returnAnalysisBtn = document.getElementById('nav-analysis-btn');
    if (returnAnalysisBtn) returnAnalysisBtn.style.display = 'none';

    const symbolInput = document.getElementById('dd-stock-input');
    if (!symbolInput) return;

    let symbol = symbolInput.value.trim().toUpperCase();
    const market = document.getElementById('main-deep-dive-container')?.dataset.researchMarket || 'US';
    if (!symbol) {
        alert("請輸入股票代碼！");
        return;
    }
    if (market === 'US') {
        const company = instantUSCompanies.find(([code, name]) => code !== symbol &&
            name.toUpperCase().split(' ')[0] === symbol);
        if (company) {
            symbol = company[0];
            symbolInput.value = symbol;
        }
    }
    const validCode = market === 'TW'
        ? /^[1-9]\d{3}(?:\.(?:TW|TWO))?$/.test(symbol)
        : /^[A-Z][A-Z0-9.\-]{0,19}$/.test(symbol) && !/\.(?:TW|TWO)$/.test(symbol);
    if (!validCode) {
        try {
            const apiRoot = typeof baseUrl !== 'undefined' ? baseUrl : '';
            const response = await fetch(`${apiRoot}/api/research/symbol-suggest?market=${market}&q=${encodeURIComponent(symbolInput.value.trim())}`);
            const matches = response.ok ? await response.json() : [];
            const exact = matches.find(item => String(item.name || '').toUpperCase() === symbol);
            const prefix = matches.find(item => String(item.name || '').toUpperCase().startsWith(symbol));
            const selected = exact || (matches.length === 1 ? matches[0] : prefix);
            if (selected?.symbol) {
                symbol = String(selected.symbol).toUpperCase();
                symbolInput.value = symbol;
            }
        } catch (_) { /* The validation below explains how to continue. */ }
    }
    if (market === 'TW' && !/^[1-9]\d{3}(?:\.(?:TW|TWO))?$/.test(symbol)) {
        alert('台股模式請輸入四位股票代碼，例如 3167。');
        return;
    }
    if (market === 'US' && (!/^[A-Z][A-Z0-9.\-]{0,19}$/.test(symbol) || /\.(?:TW|TWO)$/.test(symbol))) {
        alert('美股模式請輸入美股代碼，例如 AAPL。');
        return;
    }

    // 2. 取得 DOM 元素並切換 UI 狀態
    const loadingScreen = document.getElementById('dd-loading-screen');
    const loadingText = document.getElementById('dd-loading-text');
    const reportContainer = document.getElementById('dd-report-container');
    const emptyState = document.getElementById('dd-empty-state');
    const mainContent = document.getElementById('dd-main-content');
    if (mainContent) mainContent.classList.remove('dd-cached-view');
    const cachedNote = document.getElementById('dd-cached-report-note');
    if (cachedNote) cachedNote.hidden = true;
    const marketSwitch = document.getElementById('dd-market-switch');
    if (marketSwitch) marketSwitch.disabled = true;

    if (emptyState) emptyState.style.display = 'none';
    if (mainContent) mainContent.style.display = 'block';

    if (loadingScreen) loadingScreen.style.display = 'flex';
    if (loadingText) loadingText.innerText = market === 'TW'
        ? "正在取得 FMP 台股多季財報，並核對 Synology 研究 memo..."
        : "正在調用 FMP API 獲取：估值模型、內部人交易、法說會逐字稿...";
    if (reportContainer) reportContainer.innerHTML = "";

    try {
        // 3. 呼叫後端 API (支援環境變數 baseUrl 防呆)
        const apiRoot = typeof baseUrl !== 'undefined' ? baseUrl : '';
        const targetUrl = `${apiRoot}/api/ai_deep_dive/start`;

        const startResponse = await fetch(targetUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ symbol: symbol, market: market })
        });

        if (!startResponse.ok) {
            throw new Error(`Analysis Failed: 伺服器狀態碼 ${startResponse.status}`);
        }
        const startData = await startResponse.json();
        if (!startData.job_id) throw new Error('伺服器未建立分析工作');

        let data = null;
        const pollStartedAt = Date.now();
        const maxWaitMs = 10 * 60 * 1000;
        while (Date.now() - pollStartedAt < maxWaitMs) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            const statusResponse = await fetch(
                `${apiRoot}/api/ai_deep_dive/status/${encodeURIComponent(startData.job_id)}`,
                { cache: 'no-store' }
            );

            if (statusResponse.status === 202) {
                const progress = await statusResponse.json();
                if (loadingText) {
                    loadingText.innerText = `AI 正在分析 ${symbol}：已執行 ${progress.elapsed_seconds || 0} 秒...`;
                }
                continue;
            }

            const responseData = await statusResponse.json().catch(() => ({}));
            if (!statusResponse.ok) {
                throw new Error(responseData.error || `Analysis Failed: 伺服器狀態碼 ${statusResponse.status}`);
            }
            data = responseData;
            break;
        }

        if (!data) throw new Error('分析等待逾時，請稍後再試');
        const analysisSymbol = data.raw_data?.symbol || symbol;
        if (market === 'TW') symbolInput.value = analysisSymbol;

        // 4. 儲存至全域變數供後續 Chat 或沙盤使用
        window.currentDeepDiveData = data.raw_data;
        window.currentReportContent = data.report;
        window.currentTaiwanHistoryId = null;

        if (loadingText) loadingText.innerText = "AI 正在排版分析報告與財務雷達...";

        // 5. 渲染報告與財報防禦雷達徽章
        renderDeepDiveMarkdown(data.report, reportContainer, data.raw_data);

        if (typeof renderPremiumWidgets === 'function') {
            renderPremiumWidgets(data.raw_data);
        }

        // ==========================================
        // 🌟 6. 動態推演沙盤：數據抓取與初始化
        // ==========================================
        // 尋找 EPS (涵蓋 FMP 常見的幾種資料結構，防止找不到資料)
        let currentEps = 0;
        if (data.raw_data.quote && data.raw_data.quote.length > 0 && data.raw_data.quote[0].eps) {
            currentEps = data.raw_data.quote[0].eps;
        } else if (data.raw_data.income_statement && data.raw_data.income_statement.length > 0) {
            currentEps = data.raw_data.income_statement[0].eps;
        } else {
            currentEps = data.raw_data.eps || 1; // 給定底線值，避免乘法歸零
        }

        // 尋找當前股價
        let currentPrice = 1;
        if (data.raw_data.quote && data.raw_data.quote.length > 0 && data.raw_data.quote[0].price) {
            currentPrice = data.raw_data.quote[0].price;
        } else {
            currentPrice = data.raw_data.price || 1;
        }

        // 算出當前 P/E (防呆：如果 EPS 是負數，P/E 標記為 N/A)
        let currentPe = (currentEps > 0) ? (currentPrice / currentEps).toFixed(1) : "N/A";

        console.log(`[沙盤初始化] 抓到 EPS: ${currentEps}, 股價: ${currentPrice}, P/E: ${currentPe}`);

        // 將基準資料傳入沙盤並啟動監聽器
        if (typeof initScenarioModeling === 'function') {
            initScenarioModeling(currentEps, currentPrice, currentPe);
        }
        // ==========================================

        if (loadingText) loadingText.innerText = "正在繪製視覺化圖表...";

        // 確保全域圖表實例物件存在，避免重繪疊影
        window.deepDiveChartInstances = window.deepDiveChartInstances || {};
        document.querySelectorAll('#dd-main-content canvas').forEach(canvas => {
            canvas.style.display = '';
            canvas.parentElement?.querySelectorAll('.no-data-msg').forEach(message => message.remove());
        });

        // 7. 平行處理所有圖表繪製 (大幅提升渲染速度)
        const chartResults = await Promise.allSettled([
            drawValuationChart(analysisSymbol),
            market === 'TW' ? Promise.resolve() : drawInsiderChart(data.raw_data.insider_transactions, '', data.raw_data.market),
            drawMarginsChart(analysisSymbol),
            drawGrowthChart(analysisSymbol),
            drawCashflowChart(analysisSymbol),
            drawTechChart(analysisSymbol),
            market === 'TW' ? Promise.resolve() : drawSurpriseChart(analysisSymbol),
            drawSolvencyChart(analysisSymbol),
            drawEfficiencyChart(analysisSymbol)
        ]);
        const chartIds = ['dd-valuation-chart', 'dd-insider-chart', 'dd-financial-chart',
            'dd-growth-chart', 'dd-cashflow-chart', 'dd-tech-chart', 'dd-surprise-chart',
            'dd-solvency-chart', 'dd-efficiency-chart'];
        chartResults.forEach((result, index) => {
            if (result.status !== 'rejected') return;
            console.warn(`Chart ${chartIds[index]} unavailable`, result.reason);
            const canvas = document.getElementById(chartIds[index]);
            if (!canvas) return;
            canvas.style.display = 'none';
            const wrapper = canvas.parentElement;
            if (wrapper && !wrapper.querySelector('.no-data-msg')) {
                const message = document.createElement('div');
                message.className = 'no-data-msg';
                message.textContent = '此圖表所需資料目前無法取得；不影響上方研究報告。';
                wrapper.appendChild(message);
            }
        });

        // 8. 綁定其他交互功能
        if (typeof attachChartClickListeners === 'function') attachChartClickListeners();
        initDeepDiveChat(analysisSymbol);

    } catch (error) {
        console.error("Deep Dive Error:", error);
        if (reportContainer) {
            reportContainer.innerHTML = `<p style="color: #e74c3c; font-weight: bold; background: #331111; padding: 15px; border-radius: 8px;">⚠️ 分析發生錯誤：${error.message}</p>`;
        }
    } finally {
        // 9. 無論成功或失敗，最終一定要隱藏 Loading 畫面
        if (loadingScreen) loadingScreen.style.display = 'none';
        if (marketSwitch) marketSwitch.disabled = false;
    }
}


// ==========================================
// 渲染 Markdown 報告 (升級版：支援表格排版 + 財報防禦雷達徽章)
// ==========================================
function renderDeepDiveMarkdown(text, container, raw_data = null) {
    if (!container) return;

    // 1. 使用 marked.js 將 AI 報告轉換為 HTML
    const html = marked.parse(normalizeReportEmphasis(text));

    // 2. 🛡️ 繪製視覺化財報雷達徽章 (Anomaly Detection Radar)
    let healthBadgeHTML = '';

    if (raw_data && raw_data.health_scores) {
        let z = raw_data.health_scores.altman_z_score;
        let f = raw_data.health_scores.piotroski_f_score;

        // 判斷紅綠燈顏色 (Z-Score < 1.8 危險，F-Score < 4 危險)
        let zColor = (z !== "N/A" && z < 1.8) ? "#e74c3c" : ((z !== "N/A" && z > 3) ? "#27ae60" : "#f0b90b");
        let fColor = (f !== "N/A" && f < 4) ? "#e74c3c" : ((f !== "N/A" && f > 6) ? "#27ae60" : "#f0b90b");

        // 格式化數字 (保留兩位小數)
        let zDisplay = (typeof z === 'number') ? z.toFixed(2) : z;

        // 決定整體框線顏色（只要有一個紅燈，整體就亮紅燈警戒）
        let borderColor = (zColor === "#e74c3c" || fColor === "#e74c3c") ? "#e74c3c" : "#27ae60";
        let badgeTitle = (borderColor === "#e74c3c") ? "🚨 檢測到高風險財務紅旗" : "✅ 財務體質檢測健康";

        // 💡 終極技巧：將 Style 獨立抽成字串變數，直接避開 IDE 的 HTML/CSS 語法檢查
        let zShadowStyle = "color: " + zColor + "; font-size: 26px; text-shadow: 0px 0px 8px " + zColor + ";";
        let fShadowStyle = "color: " + fColor + "; font-size: 26px; text-shadow: 0px 0px 8px " + fColor + ";";

        healthBadgeHTML = `
        <div style="margin-bottom: 25px; padding: 15px 20px; background: #1a1a1a; border-radius: 8px; border-left: 5px solid ${borderColor}; box-shadow: 0 4px 10px rgba(0,0,0,0.4);">
            <div style="color: ${borderColor}; font-size: 14px; font-weight: bold; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                ${badgeTitle}
            </div>
            <div style="display: flex; align-items: center; justify-content: space-around;">
                <div style="text-align: center;">
                    <span style="color: #888; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">Altman Z-Score (破產風險)</span><br>
                    <strong style="${zShadowStyle}">${zDisplay}</strong>
                </div>
                <div style="width: 1px; height: 40px; background: #333;"></div>
                <div style="text-align: center;">
                    <span style="color: #888; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">Piotroski F-Score (獲利品質)</span><br>
                    <strong style="${fShadowStyle}">${f} <span style="font-size: 14px; color: #555;">/ 9</span></strong>
                </div>
            </div>
        </div>`;
    }

    // 3. 把雷達徽章放在報告最上方
    container.innerHTML = healthBadgeHTML + html;
}

// ================= 圖表繪製函式集 (全部加上 suffix) =================

async function drawValuationChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-valuation-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'valuation' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) {
        window.deepDiveChartInstances[instanceKey].destroy();
    }

    const prices = await fetchStockPriceHistory(symbol, 365 * 3);
    if (!prices.length) throw new Error('FMP 未提供此股票的歷史價格');
    const labels = prices.map(p => p.date);
    const closeData = prices.map(p => p.close);
    const sma200 = calculateSMA(closeData, 200);

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { label: '收盤價', data: closeData, borderColor: '#f0b90b', borderWidth: 1.5, pointRadius: 0 },
                { label: '200 日均線', data: sma200, borderColor: 'rgba(255, 255, 255, 0.5)', borderWidth: 1, borderDash: [5, 5], pointRadius: 0 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                x: { display: true, grid: { display: false }, ticks: { color: '#888', maxRotation: 45, minRotation: 45, maxTicksLimit: 12 } },
                y: { grid: { color: '#333' } }
            },
            plugins: { legend: { labels: { color: '#ccc' } } }
        }
    });
}

function drawInsiderChart(insiderData, suffix = '', market = 'US') {
    const canvas = document.getElementById('dd-insider-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const wrapper = canvas.parentElement; // 抓取外層的 .chart-wrapper 容器

    const instanceKey = 'insider' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) {
        window.deepDiveChartInstances[instanceKey].destroy();
    }

    // ==========================================
    // 🌟 核心修正：優雅處理「無資料」狀態
    // 不要在 Canvas 裡面硬幹文字，直接用 HTML 顯示，避免被切斷
    // ==========================================
    if (!insiderData || insiderData.length === 0) {
        // 1. 隱藏畫布
        canvas.style.display = 'none';

        // 2. 檢查是否已經有提示文字了，避免重複添加
        if (!wrapper.querySelector('.no-data-msg')) {
            const noDataDiv = document.createElement('div');
            noDataDiv.className = 'no-data-msg';
            // 使用 Flexbox 完美置中
            noDataDiv.style.cssText = 'color: #888; display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%; min-height: 150px; font-size: 14px; text-align: center;';
            noDataDiv.textContent = market === 'TW'
                ? '台股內部人交易資料尚未接入；不能據此判定沒有交易。'
                : '近期沒有可用的內部人交易資料。';
            wrapper.appendChild(noDataDiv);
        }
        return; // 提早結束，不執行畫圖
    }

    // ==========================================
    // 恢復正常畫圖狀態
    // ==========================================
    // 1. 顯示畫布
    canvas.style.display = 'block';
    // 2. 移除之前可能留下的「無資料提示文字」
    const noDataMsg = wrapper.querySelector('.no-data-msg');
    if (noDataMsg) {
        noDataMsg.remove();
    }

    // ==========================================
    // 處理資料並繪製 Chart.js
    // ==========================================
    const sortedData = [...insiderData].slice(0, 15).reverse();
    const labels = sortedData.map(d => d.transactionDate ? d.transactionDate.split(' ')[0] : 'N/A');
    const values = sortedData.map(d => d.securitiesTransacted);

    // 根據買賣類型決定顏色 (Buy = 綠色, Sell = 紅色)
    const backgroundColors = sortedData.map(d => {
        const type = (d.transactionType || "").toLowerCase();
        return (type.includes('buy') || type.includes('purchase') || type.includes('award')) ? '#00e676' : '#ff5252';
    });

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Shares Transacted',
                data: values,
                backgroundColor: backgroundColors,
                borderWidth: 0,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#888', font: {size: 10}, maxRotation: 45, minRotation: 45 },
                    grid: { display: false }
                },
                y: {
                    grid: { color: '#333' },
                    ticks: { color: '#666' }
                }
            }
        }
    });
}

async function drawMarginsChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-financial-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'financial' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) window.deepDiveChartInstances[instanceKey].destroy();

    const sortedData = (await loadDeepDiveChartRows(symbol, 'income-statement', 'income', 'quarter', 12)).reverse();

    const labels = sortedData.map(d => d.date);
    const grossMargin = sortedData.map(d => (d.grossProfit / d.revenue * 100));
    const netMargin = sortedData.map(d => (d.netIncome / d.revenue * 100));

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { label: '毛利率', data: grossMargin, borderColor: '#f0b90b', backgroundColor: 'rgba(240, 185, 11, 0.08)', fill: true, tension: 0.3 },
                { label: '淨利率', data: netMargin, borderColor: '#e67e22', borderDash: [5, 5], tension: 0.3 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { x: { display: true, grid: { display: false }, ticks: { color: '#888', maxRotation: 45, minRotation: 45 } }, y: { grid: { color: '#333' } } }, plugins: { legend: { labels: { color: '#ccc' } } } }
    });
}

async function drawGrowthChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-growth-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'growth' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) window.deepDiveChartInstances[instanceKey].destroy();

    const sortedData = (await loadDeepDiveChartRows(symbol, 'income-statement', 'income', 'annual', 10)).reverse();

    const labels = sortedData.map(d => isTaiwanDeepDive() ? d.date : d.calendarYear);
    const revenue = sortedData.map(d => d.revenue);
    const eps = sortedData.map(d => d.eps);

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                { label: 'Revenue (營收)', data: revenue, backgroundColor: 'rgba(230, 126, 34, 0.48)', borderColor: '#e67e22', borderWidth: 1, yAxisID: 'y', order: 2 },
                { type: 'line', label: 'EPS (每股盈餘)', data: eps, borderColor: '#f0b90b', backgroundColor: '#f0b90b', borderWidth: 2, pointRadius: 3, yAxisID: 'y1', order: 1 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
            scales: {
                x: { grid: { display: false }, ticks: { color: '#888' } },
                y: { type: 'linear', display: true, position: 'left', grid: { color: '#333' }, ticks: { color: '#888', callback: function(value) { return value / 1000000000 + 'B'; } } },
                y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#f0b90b' } }
            },
            plugins: { legend: { labels: { color: '#ccc' } } }
        }
    });
}

async function drawCashflowChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-cashflow-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'cashflow' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) window.deepDiveChartInstances[instanceKey].destroy();

    const sortedData = (await loadDeepDiveChartRows(symbol, 'cash-flow-statement', 'cashflow', 'annual', 10)).reverse();

    const labels = sortedData.map(d => isTaiwanDeepDive() ? d.date : d.calendarYear);
    const ocf = sortedData.map(d => d.operatingCashFlow);
    const fcf = sortedData.map(d => d.freeCashFlow);

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                { label: 'Operating Cash Flow', data: ocf, backgroundColor: 'rgba(75, 192, 192, 0.6)', borderColor: 'rgba(75, 192, 192, 1)', borderWidth: 1 },
                { label: 'Free Cash Flow', data: fcf, backgroundColor: 'rgba(153, 102, 255, 0.6)', borderColor: 'rgba(153, 102, 255, 1)', borderWidth: 1 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { x: { grid: { display: false }, ticks: { color: '#888' } }, y: { grid: { color: '#333' }, ticks: { color: '#888', callback: function(value) { return value / 1000000000 + 'B'; } } } }, plugins: { legend: { labels: { color: '#ccc' } } } }
    });
}

async function drawTechChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-tech-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'tech' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) window.deepDiveChartInstances[instanceKey].destroy();

    const rawData = await fetchStockPriceHistory(symbol, 250);
    if (!rawData.length) throw new Error('FMP 未提供此股票的歷史價格與成交量');
    const labels = rawData.map(d => d.date);
    const closePrice = rawData.map(d => d.close);
    const volume = rawData.map(d => d.volume);
    const ma20 = calculateSMA(closePrice, 20);

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { label: 'Stock Price', data: closePrice, borderColor: '#f0b90b', borderWidth: 2, pointRadius: 0, yAxisID: 'y', order: 1 },
                { label: '20 MA', data: ma20, borderColor: 'rgba(255, 255, 255, 0.6)', borderWidth: 1, borderDash: [5, 5], pointRadius: 0, yAxisID: 'y', order: 2 },
                { type: 'bar', label: 'Volume', data: volume, backgroundColor: 'rgba(230, 126, 34, 0.24)', borderColor: 'rgba(230, 126, 34, 0)', yAxisID: 'y1', order: 3 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
            scales: {
                x: { display: true, grid: { display: false }, ticks: { color: '#888', maxRotation: 45, minRotation: 45, maxTicksLimit: 12 } },
                y: { type: 'linear', display: true, position: 'right', grid: { color: '#333' }, ticks: { color: '#ccc' } },
                y1: { type: 'linear', display: false, position: 'left', min: 0, suggestedMax: Math.max(...volume) * 5 }
            },
            plugins: { legend: { labels: { color: '#ccc' } } }
        }
    });
}

// ==========================================
// 📈 1. 繪製：財報驚喜與預期落差 (Earnings Surprise)
// ==========================================
async function drawSurpriseChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-surprise-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'surprise' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) window.deepDiveChartInstances[instanceKey].destroy();

    // 呼叫 FMP 歷史財報日曆 API
    const response = await fetch(`${BASE_URL}earnings?symbol=${symbol}&limit=16`);
    if (!response.ok) throw new Error(`財報預期資料 HTTP ${response.status}`);
    let data = await response.json();
    if (!Array.isArray(data) || !data.length) throw new Error('FMP 未提供財報預期資料');

    // 過濾掉還沒發布的未來財報，並反轉為由舊到新
    const pastData = data.filter(d => d.eps !== null && d.epsEstimated !== null).reverse();
    if (!pastData.length) throw new Error('沒有實際與預估 EPS 可比較');

    const labels = pastData.map(d => d.date);
    const epsActual = pastData.map(d => d.eps);
    const epsEst = pastData.map(d => d.epsEstimated);

    // 計算驚喜幅度 (%)
    const surprisePct = pastData.map(d => {
        if (d.epsEstimated === 0) return 0;
        return ((d.eps - d.epsEstimated) / Math.abs(d.epsEstimated)) * 100;
    });

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                { label: '實際 EPS', data: epsActual, backgroundColor: '#f0b90b', yAxisID: 'y', order: 2 },
                { label: '預估 EPS', data: epsEst, backgroundColor: 'rgba(255, 255, 255, 0.2)', yAxisID: 'y', order: 3 },
                { type: 'line', label: 'Surprise % (驚喜度)', data: surprisePct, borderColor: '#2ecc71', borderWidth: 2, pointRadius: 3, yAxisID: 'y1', order: 1 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                x: { grid: { display: false }, ticks: { color: '#888' } },
                y: { type: 'linear', position: 'left', grid: { color: '#333' }, ticks: { color: '#888' } },
                y1: { type: 'linear', position: 'right', grid: { display: false }, ticks: { color: '#2ecc71', callback: v => v + '%' } }
            },
            plugins: { legend: { labels: { color: '#ccc' } } }
        }
    });
}

// ==========================================
// 🛡️ 2. 繪製：資產負債健康度 (Debt vs Cash)
// ==========================================
async function drawSolvencyChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-solvency-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'solvency' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) window.deepDiveChartInstances[instanceKey].destroy();

    const sortedData = (await loadDeepDiveChartRows(symbol, 'balance-sheet-statement', 'balance', 'annual', 10)).reverse();

    const labels = sortedData.map(d => isTaiwanDeepDive() ? d.date : d.calendarYear);
    // 總現金 = 現金 + 短期投資
    const totalCash = sortedData.map(d => (d.cashAndCashEquivalents + (d.shortTermInvestments || 0)));
    const totalDebt = sortedData.map(d => d.totalDebt);
    // 淨負債 = 總負債 - 總現金 (若為負數代表淨現金)
    const netDebt = sortedData.map((d, i) => totalDebt[i] - totalCash[i]);

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                { label: 'Total Cash (總現金)', data: totalCash, backgroundColor: 'rgba(46, 204, 113, 0.7)', yAxisID: 'y' },
                { label: 'Total Debt (總負債)', data: totalDebt, backgroundColor: 'rgba(231, 76, 60, 0.7)', yAxisID: 'y' },
                { type: 'line', label: 'Net Debt (淨負債)', data: netDebt, borderColor: '#f0b90b', borderWidth: 2, yAxisID: 'y', fill: false }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                x: { grid: { display: false }, ticks: { color: '#888' } },
                y: { grid: { color: '#333' }, ticks: { color: '#888', callback: v => (v / 1000000000).toFixed(1) + 'B' } }
            },
            plugins: { legend: { labels: { color: '#ccc' } } }
        }
    });
}

// ==========================================
// 🧠 3. 繪製：資本回報與經營效率 (ROE & ROIC)
// ==========================================
async function drawEfficiencyChart(symbol, suffix = '') {
    const canvas = document.getElementById('dd-efficiency-chart' + suffix);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const instanceKey = 'efficiency' + suffix;
    if (window.deepDiveChartInstances[instanceKey]) window.deepDiveChartInstances[instanceKey].destroy();

    const [ratiosData, metricsData] = await Promise.all([
        loadDeepDiveChartRows(symbol, 'ratios', 'ratios', 'annual', 10),
        loadDeepDiveChartRows(symbol, 'key-metrics', 'metrics', 'annual', 10)
    ]);
    const metricsByDate = new Map(metricsData.map(item => [item.date, item]));
    const sortedData = ratiosData.map(item => ({
        ...item,
        ...(metricsByDate.get(item.date) || {})
    })).reverse();

    const labels = sortedData.map(d => d.date.substring(0, 4));
    const roe = sortedData.map(d => d.returnOnEquity * 100);
    const roic = sortedData.map(d => d.returnOnCapitalEmployed * 100); // FMP 將 ROIC 標示為 ROCE

    window.deepDiveChartInstances[instanceKey] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { label: 'ROE (%)', data: roe, borderColor: '#9b59b6', backgroundColor: 'rgba(155, 89, 182, 0.1)', borderWidth: 2, fill: true, tension: 0.2 },
                { label: 'ROIC (%)', data: roic, borderColor: '#f1c40f', borderWidth: 2, borderDash: [5, 5], tension: 0.2 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                x: { grid: { display: false }, ticks: { color: '#888' } },
                y: { grid: { color: '#333' }, ticks: { color: '#888', callback: v => v + '%' } }
            },
            plugins: { legend: { labels: { color: '#ccc' } } }
        }
    });
}

// 輔助函式
function isTaiwanDeepDive() {
    return window.currentDeepDiveData?.market === 'TW';
}

async function loadDeepDiveChartRows(symbol, endpoint, field, period, limit) {
    if (isTaiwanDeepDive()) {
        const rows = window.currentDeepDiveData?.financials?.[field];
        if (!Array.isArray(rows) || !rows.length) throw new Error('台股財報沒有此圖表所需資料');
        return rows.slice(0, limit);
    }
    const response = await fetch(`${BASE_URL}${endpoint}?symbol=${encodeURIComponent(symbol)}&period=${period}&limit=${limit}`);
    if (!response.ok) throw new Error(`FMP ${endpoint}: HTTP ${response.status}`);
    const rows = await response.json();
    if (!Array.isArray(rows) || !rows.length) throw new Error(`${endpoint} 沒有可用資料`);
    return rows;
}

async function fetchStockPriceHistory(symbol, limit) {
    if (isTaiwanDeepDive()) {
        const rows = window.currentDeepDiveData?.price_history;
        if (Array.isArray(rows) && rows.length) {
            return rows.slice(-limit).sort((a, b) => String(a.date).localeCompare(String(b.date)));
        }
        // Reports produced by a still-running older server have no saved price
        // series. Recover the chart without rerunning the AI analysis.
        const currentData = window.currentDeepDiveData;
        window.taiwanPriceHistoryRequests ||= new Map();
        let pending = window.taiwanPriceHistoryRequests.get(symbol);
        if (!pending) {
            const url = `${BASE_URL}historical-price-eod/full?symbol=${encodeURIComponent(symbol)}&timeseries=1095`;
            pending = fetch(url, {cache: 'no-store'}).then(async response => {
                if (!response.ok) throw new Error(`台股歷史股價 HTTP ${response.status}`);
                const payload = await response.json();
                const historical = Array.isArray(payload.historical) ? payload.historical : [];
                if (!historical.length) throw new Error('FMP 未提供台股歷史股價');
                return historical.sort((a, b) => String(a.date).localeCompare(String(b.date)));
            });
            window.taiwanPriceHistoryRequests.set(symbol, pending);
        }
        let sorted;
        try {
            sorted = await pending;
        } finally {
            if (window.taiwanPriceHistoryRequests.get(symbol) === pending) {
                window.taiwanPriceHistoryRequests.delete(symbol);
            }
        }
        if (window.currentDeepDiveData === currentData &&
            (!Array.isArray(currentData.price_history) || !currentData.price_history.length)) {
            currentData.price_history = sorted;
        }
        if (window.currentTaiwanHistoryId && window.currentDeepDiveData === currentData) {
            const note = document.getElementById('dd-cached-report-note');
            if (note && !note.dataset.priceBackfilled) {
                note.append(' · 股價圖表為開啟時補取得，非原報告快照。');
                note.dataset.priceBackfilled = 'true';
            }
        }
        return sorted.slice(-limit);
    }
    const url = `${BASE_URL}historical-price-eod/full?symbol=${encodeURIComponent(symbol)}&timeseries=${limit}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`歷史價格 HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data.historical) || !data.historical.length) return [];
    return data.historical.slice().reverse();
}

function calculateSMA(data, window) {
    let sma = [];
    for (let i = 0; i < data.length; i++) {
        if (i < window - 1) { sma.push(null); continue; }
        let sum = 0;
        for (let j = 0; j < window; j++) sum += data[i - j];
        sma.push(sum / window);
    }
    return sma;
}

// 5. 情境感知聊天室邏輯

function initDeepDiveChat(symbol, suffix = '') {
    const chatContainer = document.getElementById('dd-chat-messages' );
    if (!chatContainer) return;

    const targetSymbol = symbol ? symbol : "該公司";
    window.chatHistory = [];

    chatContainer.innerHTML = `
        <div class="chat-bubble ai">
            <p>我是 <strong>${targetSymbol}</strong> 的研究助理，已載入本頁的財務、估值、法說會、內部人交易與新聞資料。</p>
            <p>你可以從下列角度繼續驗證投資命題：</p>
            <ul class="chat-list">
                <li><strong>估值假設</strong>：「目前股價隱含多少營收成長與利潤率改善？」</li>
                <li><strong>同業比較</strong>：「比較 ${targetSymbol} 與主要競爭對手的成長、利潤率與資本回報。」</li>
                <li><strong>風險監測</strong>：「哪些財務或營運指標惡化時，應重新檢視投資命題？」</li>
                <li><strong>內部人動向</strong>：「近半年內部人交易是否形成一致且具意義的訊號？」</li>
                <li><strong>法說會重點</strong>：「最新法說會中，管理層指引與分析師關切事項有哪些變化？」</li>
                <li><strong>情境分析</strong>：「整理樂觀、基準與悲觀情境的主要假設及失效條件。」</li>
            </ul>
            <p><small>回答僅根據目前可用資料；若資料缺漏或過期，我會明確標示限制。</small></p>
        </div>
    `;
}


// ✅ 加上 suffix 參數傳遞，並修復了 fetch URL 的反引號問題
async function sendChatQuestion(suffix = '') {
    const input = document.getElementById('dd-chat-input' + suffix);
    if (!input) return;
    const msg = input.value.trim();
    if (!msg) return;

    const chatContainer = document.getElementById('dd-chat-messages' + suffix);
    if (!chatContainer) return;

    chatContainer.innerHTML += `<div class="chat-bubble user">${msg}</div>`;

    // 儲存對話歷史
    window.chatHistory.push({ role: "user", content: msg });

    input.value = "";
    chatContainer.scrollTop = chatContainer.scrollHeight;

    const loadingId = "chat-loading-" + Date.now();
    const loadingHTML = `
    <div id="${loadingId}" class="chat-bubble ai" style="display: flex; align-items: center;">
        <div class="chat-typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
        <div class="chat-loading-text">CIO 正在跨維度檢索智庫與沙盤推演中...</div>
    </div>
`;
    chatContainer.innerHTML += loadingHTML;

    try {
        // 🚨 這裡務必使用「反引號 ( ` )」 (鍵盤左上角 Esc 下面那顆)，才能正確解析變數！
        // 並且加上了 typeof 檢查，避免 baseUrl 未定義時報錯
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/chat_with_context` : '/api/chat_with_context';

        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: msg,
                history: window.chatHistory,
                context_data: window.currentDeepDiveData,
                report_content: window.currentReportContent
            })
        });

        // 預防伺服器回傳 HTML (例如 500 或 404 錯誤)
        if (!response.ok) {
            throw new Error(`伺服器回應異常，狀態碼: ${response.status}`);
        }

        const data = await response.json();
        const loadingDiv = document.getElementById(loadingId);
        if(loadingDiv) loadingDiv.remove();

        const aiReply = data.reply || "我沒有得出結論，請再問一次。";

        window.chatHistory.push({ role: "assistant", content: aiReply });

        const formattedReply = formatChatContent(aiReply);
        chatContainer.innerHTML += `<div class="chat-bubble ai">${formattedReply}</div>`;
        chatContainer.scrollTop = chatContainer.scrollHeight;

    } catch (error) {
        console.error("Chat Error:", error);
        const loadingDiv = document.getElementById(loadingId);
        if(loadingDiv) loadingDiv.innerText = "⚠️ 伺服器處理時發生了一些問題，請檢查網路連線或稍後再試。";
    }
}

// 升級版：使用 marked.js 完美解析聊天室內容 (包含表格、粗體與超連結)
function formatChatContent(text) {
    if (!text) return "";

    // 1. 讓 marked.js 幫我們把 Markdown 轉換成標準的 HTML
    let html = marked.parse(text);

    // 2. 為了讓使用者點擊連結時不會離開你的系統，我們要強制把所有 <a> 標籤加上 target="_blank"
    // 同時給它漂亮的藍色底線樣式
    html = html.replace(/<a href="/g, '<a target="_blank" style="color: #4da6ff; text-decoration: underline;" href="');

    return html;
}


// 1. Debounce 函式 (防止 API 呼叫過於頻繁)
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        // 如果計時器還在跑，就把它清除（重置倒數）
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        // 設定新的計時器，時間到了才執行傳入的 func
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

/* ==========================================================================
   2. 搜尋輸入框邏輯 (包含自動修正拼寫錯誤)
   ========================================================================== */
const ddSuggestionCache = new Map();
let usCompanyIndex = [];
document.addEventListener('DOMContentLoaded', () => {
    const searchInputs = document.querySelectorAll('.dd-search-input');
    if (document.getElementById('dd-stock-input')) fetch('/static/data/us_company_index.json?v=20261108', {cache: 'force-cache'})
        .then(response => response.ok ? response.json() : null)
        .then(data => {
            if (!Array.isArray(data?.companies)) return;
            usCompanyIndex = data.companies;
            ddSuggestionCache.clear();
            const input = document.getElementById('dd-stock-input');
            if (input?.value.trim() && document.getElementById('main-deep-dive-container')?.dataset.researchMarket === 'US') {
                input.dispatchEvent(new Event('input', {bubbles: true}));
            }
        })
        .catch(() => { /* The popular-company list and live search still work. */ });
    searchInputs.forEach(input => {
        let timer;
        let controller;
        let requestId = 0;
        input.addEventListener('input', () => {
            const query = input.value.trim();
            const suggestionsBox = input.parentElement.querySelector('.dd-suggestions-list');
            if (!suggestionsBox) return;
            clearTimeout(timer);
            controller?.abort();
            const currentRequest = ++requestId;
            if (!query) {
                suggestionsBox.classList.remove('active');
                suggestionsBox.replaceChildren();
                return;
            }
            const market = input.id === 'dd-stock-input'
                    ? (document.getElementById('main-deep-dive-container')?.dataset.researchMarket || 'US') : 'US';
            const cacheKey = `${market}:${query.toUpperCase()}`;
            const cached = ddSuggestionCache.get(cacheKey);
            const instant = market === 'US' ? findInstantUSSuggestions(query) : [];
            if (cached && cached.expires > Date.now()) {
                if (cached.rows.length) renderDDSuggestions(cached.rows, suggestionsBox, input);
                else {
                    suggestionsBox.textContent = '找不到符合的公司，請試試股票代號或完整名稱。';
                    suggestionsBox.classList.add('active');
                }
                return;
            }
            if (instant.length) renderDDSuggestions(instant, suggestionsBox, input);
            else {
                suggestionsBox.textContent = '搜尋中…';
                suggestionsBox.classList.add('active');
            }
            if (market === 'US' && query.length <= 2 && usCompanyIndex.length) {
                ddSuggestionCache.set(cacheKey, {rows: instant, expires: Date.now() + 30 * 60_000});
                return;
            }
            timer = setTimeout(async () => {
                controller = new AbortController();
                try {
                    const apiRoot = typeof baseUrl !== 'undefined' ? baseUrl : '';
                    const url = `${apiRoot}/api/research/symbol-suggest?market=${market}&q=${encodeURIComponent(query)}`;
                    const response = await fetch(url, {signal: controller.signal});
                    if (!response.ok) throw new Error(`HTTP ${response.status}`);
                    const data = await response.json();
                    if (currentRequest !== requestId || input.value.trim() !== query ||
                        (input.id === 'dd-stock-input' && document.getElementById('main-deep-dive-container')?.dataset.researchMarket !== market)) return;
                    const seen = new Set();
                    const merged = [...instant, ...data].filter(item => {
                        const symbol = String(item.symbol || '').toUpperCase();
                        if (!symbol || seen.has(symbol)) return false;
                        seen.add(symbol);
                        return true;
                    });
                    ddSuggestionCache.set(cacheKey, {rows: merged.slice(0, 12), expires: Date.now() + (merged.length ? 30 * 60_000 : 30_000)});
                    if (ddSuggestionCache.size > 200) ddSuggestionCache.delete(ddSuggestionCache.keys().next().value);
                    renderDDSuggestions(merged.slice(0, 12), suggestionsBox, input);
                    if (!merged.length) {
                        suggestionsBox.textContent = '找不到符合的公司，請試試股票代號或完整名稱。';
                        suggestionsBox.classList.add('active');
                    }
                } catch (error) {
                    if (error.name === 'AbortError' || currentRequest !== requestId) return;
                    if (!instant.length) {
                        suggestionsBox.textContent = '搜尋暫時無法使用；仍可直接輸入股票代號。';
                        suggestionsBox.classList.add('active');
                    }
                }
            }, market === 'TW' ? 100 : 180);
        });
        input.addEventListener('keydown', event => {
            const box = input.parentElement.querySelector('.dd-suggestions-list');
            const options = [...(box?.querySelectorAll('.dd-suggestion-item') || [])];
            if (!box?.classList.contains('active') || !options.length) return;
            let active = options.findIndex(option => option.classList.contains('is-active'));
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                active = (active + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
                options.forEach((option, index) => option.classList.toggle('is-active', index === active));
                options[active].scrollIntoView({block: 'nearest'});
            } else if (event.key === 'Enter' && active >= 0) {
                event.preventDefault();
                options[active].click();
            } else if (event.key === 'Escape') {
                box.classList.remove('active');
            }
        });
    });

    // 點擊畫面其他空白處時，關閉所有的推薦框
    document.addEventListener('click', (e) => {
        document.querySelectorAll('.dd-suggestions-list').forEach(box => {
            if (!box.contains(e.target) && !e.target.classList.contains('dd-search-input')) {
                box.classList.remove('active');
            }
        });
    });
});

const instantUSCompanies = [
    ['AAPL', 'Apple 蘋果'], ['MSFT', 'Microsoft 微軟'], ['NVDA', 'NVIDIA 輝達'],
    ['GOOGL', 'Alphabet Google 谷歌'], ['AMZN', 'Amazon 亞馬遜'],
    ['META', 'Meta 臉書'], ['TSLA', 'Tesla 特斯拉'], ['AMD', 'Advanced Micro Devices 超微'],
    ['AVGO', 'Broadcom 博通'], ['TSM', 'Taiwan Semiconductor 台積電 ADR'],
    ['PLTR', 'Palantir'], ['ORCL', 'Oracle 甲骨文'], ['JPM', 'JPMorgan 摩根大通']
];
function findInstantUSSuggestions(query) {
    const needle = query.toUpperCase().replace(/\s+/g, '');
    const popular = instantUSCompanies
        .filter(([symbol, name]) => symbol.includes(needle) || name.toUpperCase().replace(/\s+/g, '').includes(needle))
        .sort((a, b) => Number(!a[0].startsWith(needle)) - Number(!b[0].startsWith(needle)))
        .slice(0, 8).map(([symbol, name]) => ({symbol, name}));
    const indexed = usCompanyIndex
        .filter(item => item.symbol.includes(needle) || item.name.toUpperCase().replace(/\s+/g, '').includes(needle))
        .sort((a, b) => Number(!a.symbol.startsWith(needle)) - Number(!b.symbol.startsWith(needle)) ||
            Number(!a.name.toUpperCase().startsWith(needle)) - Number(!b.name.toUpperCase().startsWith(needle)))
        .slice(0, 12);
    const seen = new Set();
    return [...popular, ...indexed].filter(item => {
        if (seen.has(item.symbol)) return false;
        seen.add(item.symbol);
        return true;
    }).slice(0, 12);
}

// 負責將推薦資料畫到 HTML 上的函數
function renderDDSuggestions(data, suggestionsBox, inputElement) {
    suggestionsBox.replaceChildren();
    if (!data || data.length === 0) {
        suggestionsBox.classList.remove('active');
        return;
    }

    data.forEach(item => {
        const div = document.createElement('div');
        div.className = 'dd-suggestion-item';
        div.setAttribute('role', 'option');
        const symbol = document.createElement('span');
        symbol.className = 'dd-suggestion-symbol';
        symbol.textContent = item.symbol;
        const name = document.createElement('span');
        name.className = 'dd-suggestion-name';
        name.textContent = item.name || '';
        div.append(symbol, name);

        // 點擊選項時的動作
        div.onclick = () => {
            inputElement.value = item.symbol; // 填入正確的代碼
            suggestionsBox.classList.remove('active'); // 隱藏推薦框
        };

        suggestionsBox.appendChild(div);
    });
    suggestionsBox.classList.add('active');
}
/**/
document.addEventListener('DOMContentLoaded', () => {
    initResizeHandle();
});

function initResizeHandle() {
    const handle = document.getElementById('dd-resize-handle');
    const leftPanel = document.getElementById('dd-left-panel');
    const reportArea = document.getElementById('dd-report-container');

    // 安全檢查
    if (!handle || !leftPanel || !reportArea) return;

    let isResizing = false;

    // 1. 滑鼠按下：開始拖拉
    handle.addEventListener('mousedown', (e) => {
        isResizing = true;
        handle.classList.add('active'); // 改變顏色
        document.body.style.cursor = 'row-resize'; // 強制全局游標
        e.preventDefault(); // 防止選取文字
    });

    // 2. 滑鼠移動：計算高度
    document.addEventListener('mousemove', (e) => {
        if (!isResizing) return;

        // 取得 leftPanel 頂部距離視窗頂部的距離
        const panelRect = leftPanel.getBoundingClientRect();
        const panelTop = panelRect.top;

        // 計算滑鼠當前位置相對於 panel 頂部的距離 = 新的報告區高度
        // e.clientY 是滑鼠在視窗中的 Y 座標
        let newHeight = e.clientY - panelTop;

        // 限制範圍 (選擇性，因為 CSS min/max-height 也會擋，但 JS 擋更滑順)
        const minHeight = 100;
        const maxHeight = leftPanel.clientHeight - 150; // 留 150px 給聊天室

        if (newHeight >= minHeight && newHeight <= maxHeight) {
            reportArea.style.height = `${newHeight}px`;
        }
    });

    // 3. 滑鼠放開：結束拖拉
    document.addEventListener('mouseup', () => {
        if (isResizing) {
            isResizing = false;
            handle.classList.remove('active');
            document.body.style.cursor = 'default';
        }
    });
}


// 輔助函式：計算移動平均線 (SMA)
// 如果你之前還沒加這個，請務必加上
function calculateSMA(data, window) {
    let sma = [];
    for (let i = 0; i < data.length; i++) {
        if (i < window - 1) {
            sma.push(null); // 資料不足時補 null
            continue;
        }
        let sum = 0;
        for (let j = 0; j < window; j++) {
            sum += data[i - j];
        }
        sma.push(sum / window);
    }
    return sma;
}

// 全域變數，用來儲存彈出視窗中的圖表實例
let popupChartInstance = null;

function attachChartClickListeners() {
    const chartCanvases = document.querySelectorAll('.dd-chart-card canvas');
    chartCanvases.forEach(canvas => {
        canvas.removeEventListener('click', handleChartClick);
        canvas.addEventListener('click', handleChartClick);
    });
}

function handleChartClick(event) {
    const clickedCanvas = event.target;
    const cardDiv = clickedCanvas.closest('.dd-chart-card');
    const titleText = cardDiv.querySelector('.dd-chart-title').innerText;
    openChartPopup(clickedCanvas.id, titleText);
}

function openChartPopup(originalCanvasId, title) {
    const originalChart = Chart.getChart(originalCanvasId);
    if (!originalChart) return;

    document.getElementById('chart-popup-modal').style.display = 'flex';
    document.getElementById('chart-popup-title').innerText = title;
    const popupCanvas = document.getElementById('popup-canvas');

    if (popupChartInstance) popupChartInstance.destroy();

    const newConfig = {
        type: originalChart.config.type,
        data: originalChart.config.data,
        options: Object.assign({}, originalChart.options, {
            responsive: true, maintainAspectRatio: false, animation: false,
            plugins: { ...originalChart.options.plugins, legend: { display: true, position: 'top', labels: { color: '#ffffff', font: { size: 14 } } } }
        })
    };
    popupChartInstance = new Chart(popupCanvas, newConfig);
}

function closeChartPopup() {
    document.getElementById('chart-popup-modal').style.display = 'none';
    if (popupChartInstance) {
        popupChartInstance.destroy();
        popupChartInstance = null;
    }
}

// 拖拉調整高度功能
document.addEventListener('DOMContentLoaded', () => {
    initResizeHandle();
});

function initResizeHandle() {
    const handle = document.getElementById('dd-resize-handle');
    const leftPanel = document.getElementById('dd-left-panel');
    const reportArea = document.getElementById('dd-report-container');

    if (!handle || !leftPanel || !reportArea) return;

    let isResizing = false;

    handle.addEventListener('mousedown', (e) => {
        isResizing = true;
        handle.classList.add('active');
        document.body.style.cursor = 'row-resize';
        e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
        if (!isResizing) return;
        const panelRect = leftPanel.getBoundingClientRect();
        const panelTop = panelRect.top;
        let newHeight = e.clientY - panelTop;
        const minHeight = 100;
        const maxHeight = leftPanel.clientHeight - 150;
        if (newHeight >= minHeight && newHeight <= maxHeight) reportArea.style.height = `${newHeight}px`;
    });

    document.addEventListener('mouseup', () => {
        if (isResizing) {
            isResizing = false;
            handle.classList.remove('active');
            document.body.style.cursor = 'default';
        }
    });
}

function handleChatKey(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // 防止預設行為
        sendChatQuestion();     // 觸發發送訊息
    }
}

function triggerAnalysis(symbol, event) {
    // 💡 阻止 <a> 標籤或 <button> 的預設跳轉/重整行為
    if (event) {
        event.preventDefault();
    }

    setDeepDiveMarket('US');
    const input = document.getElementById('dd-stock-input');
    if (input) {
        input.value = symbol; // 自動把股票代碼填入上方搜尋框
        runDeepDive(event);   // 把 event 傳遞下去
    }
}
// ==========================================
// 🔘 導覽列按鈕亮燈狀態統一控管
// ==========================================
function updateNavButtons(activeButtonId) {
    const btnIds = ['screener-toggle-btn', 'trump-toggle-btn', 'sentiment-toggle-btn', 'nav-news-btn'];
    btnIds.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.style.background = '';
            btn.style.color = '';
            btn.classList.toggle('is-active', id === activeButtonId);
        }
    });

    const screenerBtn = document.getElementById('screener-toggle-btn');
    if (screenerBtn && activeButtonId !== 'screener-toggle-btn') {
        screenerBtn.textContent = 'AI 選股';
    }

    if (activeButtonId === 'screener-toggle-btn' && screenerBtn) {
        screenerBtn.textContent = '返回個股分析';
    }
}

// ✨ 新增：觸發後端生成 Excel 的函式
async function triggerExcelDownload(event) {
    if (event) event.preventDefault();

    const symbolInput = document.getElementById('dd-stock-input');
    if (!symbolInput) return;

    const symbol = symbolInput.value.trim().toUpperCase();
    if (!symbol) {
        alert("請先輸入要抓取的股票代碼！");
        return;
    }

    // 改變按鈕狀態，避免使用者重複連點
    const btn = event.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = "⏳ 伺服器抓取中...";
    btn.style.background = "#555";
    btn.disabled = true;

    try {
        // 設定 API 路由
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/export_excel` : '/api/export_excel';

        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ symbol: symbol })
        });

        const data = await response.json();

        if (response.ok) {
            alert(`🎉 抓取成功！\n${symbol} 的 20 年財務數據與逐字稿已存入Google dirve "美股資訊:資料夾中`);
        } else {
            alert(`❌ 抓取失敗：${data.error}`);
        }
    } catch (error) {
        console.error("Excel Export Error:", error);
        alert("連線到伺服器失敗，請檢查後端是否正常運作。");
    } finally {
        // 恢復按鈕狀態
        btn.innerHTML = originalText;
        btn.style.background = "#27ae60";
        btn.disabled = false;
    }
}

/* ==========================================================================
   ✨ 語意選股器 (Semantic Screener) 專屬邏輯
   ========================================================================== */
function toggleScreener() {
    const briefingSection = document.getElementById('daily-briefing-section');
    if (briefingSection) briefingSection.style.display = 'none';

    const emptyState = document.getElementById('dd-empty-state');
    const mainContent = document.getElementById('dd-main-content');
    const screenerContent = document.getElementById('dd-screener-content');
    const trumpContent = document.getElementById('dd-trump-content');
    const sentimentContent = document.getElementById('dd-sentiment-content');

    const searchInput = document.getElementById('dd-stock-input');
    const analyzeBtn = document.querySelector('.btn-analyze') || document.querySelector('button[onclick="runDeepDive()"]');
    if (searchInput) { searchInput.disabled = false; searchInput.style.opacity = '1'; searchInput.placeholder = "ENTER SYMBOL (E.G. AAPL)"; }
    if (analyzeBtn) { analyzeBtn.disabled = false; analyzeBtn.style.opacity = '1'; }

    if (screenerContent.style.display === 'none' || screenerContent.style.display === '') {
        updateNavButtons('screener-toggle-btn'); // 👈 語意選股亮燈

        if(emptyState) emptyState.style.display = 'none';
        if(mainContent) mainContent.style.display = 'none';
        if(trumpContent) trumpContent.style.display = 'none';
        if(sentimentContent) sentimentContent.style.display = 'none';
        screenerContent.style.display = 'block';
    } else {
        updateNavButtons(null); // 👈 關閉語意選股，按鈕全熄滅

        screenerContent.style.display = 'none';
        if(trumpContent) trumpContent.style.display = 'none';
        if(sentimentContent) sentimentContent.style.display = 'none';

        if(window.currentReportContent && window.currentReportContent !== "") {
            if(mainContent) mainContent.style.display = 'block';
        } else {
            if(emptyState) emptyState.style.display = 'block';
        }
    }
}
// 2. 呼叫後端選股 API 並渲染表格
async function runSemanticScreener() {
    const inputField = document.getElementById('screener-input');
    const query = inputField.value.trim();

    if (!query) {
        alert("請輸入您想尋找的投資主題或條件！");
        return;
    }

    const resultsContainer = document.getElementById('screener-results-container');
    const loadingText = document.getElementById('screener-loading');
    const tbody = document.getElementById('screener-table-body');
    const table = document.getElementById('screener-table');

    // UI 狀態切換
    resultsContainer.style.display = 'block';
    loadingText.style.display = 'block';
    table.style.display = 'none';
    tbody.innerHTML = '';

    try {

        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/semantic_screener` : '/api/semantic_screener';

        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: query })
        });

        if (!response.ok) throw new Error(`API 錯誤: ${response.status}`);
        const data = await response.json();

        loadingText.style.display = 'none';
        table.style.display = 'table';

        // 確保後端有回傳 results 陣列
        if (data.results && data.results.length > 0) {
            data.results.forEach(item => {
                // 生成安全的 HTML 結構 (支援點擊標的直接跳轉單股分析)
                tbody.innerHTML += `
                    <tr style="border-bottom: 1px solid #333; transition: background 0.2s;" onmouseover="this.style.background='#2a2a2a'" onmouseout="this.style.background='transparent'">
                        <td style="padding: 15px; font-weight: bold; vertical-align: top;">
                            <a href="#" onclick="toggleScreener(); triggerAnalysis('${item.symbol}', event);" style="color: #f0b90b; text-decoration: none; font-size: 18px; display: block; margin-bottom: 4px;">${item.symbol}</a>
                            <span style="color: #888; font-size: 13px;">${item.companyName || ''}</span>
                        </td>
                        <td style="padding: 15px; vertical-align: top; color: #ddd;">
                            ${item.metrics || 'N/A'}
                        </td>
                        <td style="padding: 15px; vertical-align: top;">
                            <span style="background: rgba(52, 152, 219, 0.2); color: #3498db; padding: 4px 8px; border-radius: 4px; font-size: 13px;">
                                ${item.intensity || '相關'}
                            </span>
                        </td>
                        <td style="padding: 15px; vertical-align: top; line-height: 1.6;">
                            <div style="color: #ccc; margin-bottom: 8px;">"${item.snippet}"</div>
                            <a href="${item.source_url}" target="_blank" style="color: #3498db; text-decoration: none; font-size: 13px; display: inline-flex; align-items: center; gap: 4px;">
                                <span>🔗</span> 查看原始法說會/新聞出處
                            </a>
                        </td>
                    </tr>
                `;
            });
        } else {
            tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 30px; color: #888;">根據您的條件，查無完全符合的標的。請嘗試放寬量化標準。</td></tr>`;
        }

    } catch (error) {
        console.error("Screener Error:", error);
        loadingText.style.display = 'none';
        table.style.display = 'table';
        tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 30px; color: #ff5252;">伺服器處理時發生錯誤，請稍後再試。</td></tr>`;
    }
}

// ==========================================
// AI 語意選股器 - 自動填寫提示詞
// ==========================================
function fillPrompt(promptText) {
    const inputField = document.getElementById('screener-input');
    if (inputField) {
        inputField.value = promptText;
        inputField.style.transition = "background-color 0.3s";
        inputField.style.backgroundColor = "rgba(52, 152, 219, 0.3)";
        setTimeout(() => {
            inputField.style.backgroundColor = "#222";
        }, 300);
        setTimeout(() => {
            runSemanticScreener();
        }, 350);
    }
}

// ==========================================
// 雙核心面板切換邏輯
// ==========================================
// 1. 啟動川普面板
function toggleTrumpScreener() {
    const briefingSection = document.getElementById('daily-briefing-section');
    if (briefingSection) briefingSection.style.display = 'none';
    if(document.getElementById('dd-main-content')) document.getElementById('dd-main-content').style.display = 'none';
    if(document.getElementById('dd-screener-content')) document.getElementById('dd-screener-content').style.display = 'none';
    if(document.getElementById('dd-empty-state')) document.getElementById('dd-empty-state').style.display = 'none';
    if(document.getElementById('dd-sentiment-content')) document.getElementById('dd-sentiment-content').style.display = 'none';

    const trumpContent = document.getElementById('dd-trump-content');
    if(trumpContent) trumpContent.style.display = 'block';

    const searchInput = document.getElementById('dd-stock-input');
    const analyzeBtn = document.querySelector('.btn-analyze') || document.querySelector('button[onclick="runDeepDive()"]');
    if (searchInput) { searchInput.disabled = false; searchInput.style.opacity = '1'; searchInput.placeholder = "ENTER SYMBOL (E.G. AAPL)"; }
    if (analyzeBtn) { analyzeBtn.disabled = false; analyzeBtn.style.opacity = '1'; }

    updateNavButtons('trump-toggle-btn'); // 👈 川普按鈕亮燈
}


// ==========================================
// 川普大腦策略執行 (終極防呆版)
// ==========================================
async function runTrumpStrategy(strategyName) {
    const resultsContainer = document.getElementById('trump-results-container');
    const loading = document.getElementById('trump-loading');
    const tableWrapper = document.getElementById('trump-table-wrapper'); // ✨ 新增：抓取專門放表格的容器

    if (!resultsContainer || !loading || !tableWrapper) {
        alert("⚠️ 系統找不到對應的 HTML 容器！請確認 home.html 是否正確存檔。");
        return;
    }

    // 每次執行前，先清空舊的表格，並顯示外層容器與 Loading
    tableWrapper.innerHTML = '';
    resultsContainer.style.display = 'block';
    loading.style.display = 'block';
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

    loading.innerHTML = `<div class="loader" style="margin: 0 auto 15px auto;"><div></div><div></div><div></div></div>啟動雙大腦引擎！正在為您交叉比對 <b>[${strategyName}]</b> 政策與財報護城河...`;

    try {
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/trump_screener` : '/api/trump_screener';

        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ strategy: strategyName })
        });

        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            const data = await response.json();
            loading.style.display = 'none'; // 隱藏 loading

            if (response.ok && data.results) {
                let tableHTML = `<table style="width: 100%; border-collapse: collapse; color: #ddd; text-align: left; font-size: 15px;">
                                    <thead>
                                        <tr style="border-bottom: 2px solid #e74c3c; background: #252525;">
                                            <th style="padding: 15px; color: #e74c3c; width: 12%;">股票標的</th>
                                            <th style="padding: 15px; color: #e74c3c; width: 25%;">量化條件 (FMP)</th>
                                            <th style="padding: 15px; color: #e74c3c; width: 63%;">雙引擎策略解析 (Macro + Micro)</th>
                                        </tr>
                                    </thead><tbody>`;

                data.results.forEach(item => {
                    tableHTML += `
                    <tr style="border-bottom: 1px solid #333; transition: background 0.2s;" onmouseover="this.style.background='#2c2c2c'" onmouseout="this.style.background='transparent'">
                        <td style="padding: 15px; vertical-align: top;">
                            <strong style="color: #e74c3c; font-size: 18px;">${item.symbol}</strong><br>
                            <span style="font-size: 12px; color: #888;">${item.companyName}</span>
                        </td>
                        <td style="padding: 15px; vertical-align: top; line-height: 1.5;">${item.metrics}</td>
                        <td style="padding: 15px; vertical-align: top; line-height: 1.6; color: #ccc;">
                            ${item.snippet}<br>
                            <a href="${item.source_url}" target="_blank" style="color: #3498db; text-decoration: none; font-size: 13px; display: inline-block; margin-top: 8px;">🔗 查看原始情報出處</a>
                        </td>
                    </tr>`;
                });

                tableHTML += `</tbody></table>`;

                // ✨ 修正點：將內容寫入 wrapper，而不是覆蓋整個 Container！
                tableWrapper.innerHTML = `<h4 style="color: #e74c3c; margin-top: 0; margin-bottom: 20px; font-size: 18px;">🦅 【${strategyName}】戰情篩選結果</h4>` + tableHTML;
            } else {
                tableWrapper.innerHTML = `<p style="color: #e74c3c;">查詢失敗: ${data.error || "未知錯誤"}</p>`;
            }
        } else {
            loading.style.display = 'none';
            // ✨ 修正點：將 500 錯誤也寫入 wrapper
            tableWrapper.innerHTML = `<div style="background: #331111; padding: 20px; border-left: 4px solid #e74c3c; border-radius: 4px;">
                <h4 style="color: #e74c3c; margin-top: 0;">⚠️ 伺服器後端發生錯誤 (500 Python Crash)</h4>
                <p style="color: #ccc; margin-bottom: 0;">請立刻打開您的 <b>PyCharm 終端機</b>，尋找紅色的 <code>Traceback</code> 錯誤！</p>
            </div>`;
        }

    } catch (error) {
        loading.style.display = 'none';
        // ✨ 修正點：將網路錯誤也寫入 wrapper
        tableWrapper.innerHTML = `<p style="color: #e74c3c; font-weight: bold;">⚠️ 網路連線失敗: ${error.message}</p>`;
    }
}

// 啟動沙盤監聽
function initScenarioModeling(currentEps, currentPrice, currentPe) {
    const cagrSlider = document.getElementById('slider-cagr');
    const peSlider = document.getElementById('slider-pe');
    const cagrVal = document.getElementById('cagr-val');
    const peVal = document.getElementById('pe-val');
    const targetPriceVal = document.getElementById('target-price-val');

    // 👇 1. 將當前基準數據寫入 UI 👇
    const baselinePriceEl = document.getElementById('baseline-price');
    const baselineEpsEl = document.getElementById('baseline-eps');
    const baselinePeEl = document.getElementById('baseline-pe');

    if (baselinePriceEl) baselinePriceEl.innerText = `$${currentPrice.toFixed(2)}`;
    if (baselineEpsEl) baselineEpsEl.innerText = `$${currentEps.toFixed(2)}`;
    if (baselinePeEl) baselinePeEl.innerText = (currentPe === "N/A") ? "N/A" : `${currentPe}x`;

    // 👇 2. 智慧預設：將 P/E 滑桿的初始值設定為當前 P/E (若為負數則預設 15) 👇
    if (currentPe !== "N/A") {
        // 確保不要超出滑桿的 5~60 範圍
        let safeSliderPe = Math.min(Math.max(Math.round(currentPe), 5), 60);
        peSlider.value = safeSliderPe;
    } else {
        peSlider.value = 15;
    }

    const updateCalc = () => {
        const cagr = parseFloat(cagrSlider.value) / 100;
        const pe = parseFloat(peSlider.value);

        cagrVal.innerText = (cagr * 100).toFixed(0) + '%';
        peVal.innerText = pe + 'x';

        // 核心公式：5 年後 EPS = 現在 EPS * (1 + CAGR)^5
        if (currentEps && currentEps !== "N/A") {
            // 如果 EPS 是負的，給個防呆計算 (假設它能轉虧為盈)
            const baseEps = currentEps > 0 ? currentEps : 0.5;
            const futureEps = baseEps * Math.pow((1 + cagr), 5);
            const targetPrice = futureEps * pe;

            targetPriceVal.innerText = '$' + targetPrice.toFixed(2);

            // 根據預期回報改變顏色
            const totalReturn = (targetPrice / currentPrice) - 1;
            targetPriceVal.style.color = totalReturn > 0.5 ? "#27ae60" : (totalReturn < 0 ? "#e74c3c" : "#f0b90b");
        }
    };

    cagrSlider.oninput = updateCalc;
    peSlider.oninput = updateCalc;

    // 當使用者停止拖動時，觸發 AI 評論 (防手震延遲)
    let timeout;
    const triggerAi = () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => getScenarioAiComment(cagrSlider.value, peSlider.value), 800);
    };
    cagrSlider.onchange = triggerAi;
    peSlider.onchange = triggerAi;

    updateCalc(); // 初始計算一次
}

// 取得 AI 評論
// 覆蓋你 main.js 裡的 getScenarioAiComment 函式
function getScenarioAiComment(cagr, pe) {
    const commentBox = document.getElementById('scenario-ai-comment');
    if (!commentBox) return;

    commentBox.innerHTML = '<span style="color: #888;">CIO 正在審核您的假設...</span>';

    const symbolInput = document.getElementById('dd-stock-input');
    const stockSymbol = symbolInput ? symbolInput.value.trim().toUpperCase() : "UNKNOWN";

    // 🌟 核心修正：直接使用相對路徑，徹底避開 baseUrl 可能造成的 CORS 或網址無效地雷
    const apiUrl = '/api/scenario_comment';

    // 加上 Debug 訊息，讓你按 F12 時能看見到底送出了什麼
    console.log(`[Debug] 準備發送沙盤數據至: ${apiUrl}`, { symbol: stockSymbol, cagr: cagr, pe: pe });

    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            symbol: stockSymbol,
            cagr: cagr,
            pe: pe
        })
    })
        .then(response => {
            if (!response.ok) {
                // 🌟 增強防護：如果 Python 當機吐出 HTML 原生 500 頁面，這裡才不會解析 JSON 失敗
                return response.text().then(text => {
                    let errMsg = `伺服器狀態異常 (${response.status})`;
                    try {
                        const errData = JSON.parse(text);
                        errMsg = errData.comment || errMsg;
                    } catch (e) {
                        console.error("後端回傳了非 JSON 格式的錯誤:", text);
                    }
                    throw new Error(errMsg);
                });
            }
            return response.json();
        })
        .then(data => {
            if (data && data.comment) {
                commentBox.innerHTML = `🦅 <strong>CIO:</strong> <span style="color: #ccc;">${data.comment}</span>`;
            }
        })
        .catch(error => {
            console.error('Error fetching AI comment: ', error);
            // 將生硬的 Failed to fetch 轉換為易讀的提示
            let errorMsg = error.message === "Failed to fetch" ? "網路連線被阻擋或伺服器無回應，請確認 Flask 伺服器是否正常運行。" : error.message;
            commentBox.innerHTML = `<span style="color: #e74c3c;">⚠️ ${errorMsg}</span>`;
        });
}

// 輔助函式：將透明背景的圖表，填上深色底色後轉成圖片
function getCanvasWithBackground(canvas, backgroundColor) {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const ctx = tempCanvas.getContext('2d');
    // 填上深色底，否則圖表的白字在 PDF 的白紙上會看不見
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    ctx.drawImage(canvas, 0, 0);
    return tempCanvas.toDataURL('image/jpeg', 1.0);
}

async function downloadDashboardPDF(event, destination = 'cloud') {
    if (event) event.preventDefault();

    const symbolInput = document.getElementById('dd-stock-input');
    const symbol = (symbolInput?.value.trim().toUpperCase() || 'UNKNOWN').replace(/[^A-Z0-9._-]/g, '').slice(0, 24) || 'UNKNOWN';

    // 1. 確認有報告內容
    if (!window.currentReportContent) {
        alert("目前沒有分析報告可供匯出，請先執行 Analyze。");
        return;
    }

    // 2. 顯示 Loading 提示
    const exportButtons = [...document.querySelectorAll('.dd-export-actions .dd-export-btn')];
    const buttonLabels = exportButtons.map(button => [button, button.innerHTML]);
    const activeButton = event?.currentTarget;
    exportButtons.forEach(button => { button.disabled = true; });
    if (activeButton) activeButton.textContent = '正在產生 PDF…';

    try {
        // 3. 收集所有圖表 Base64
        const chartData = [];
        const canvasIds = [
            { id: 'dd-valuation-chart', title: '股價與 200 日均線' },
            { id: 'dd-insider-chart', title: '內部人交易趨勢' },
            { id: 'dd-financial-chart', title: '獲利率趨勢' },
            { id: 'dd-growth-chart', title: '營收與每股盈餘' },
            { id: 'dd-cashflow-chart', title: '現金流結構' },
            { id: 'dd-tech-chart', title: '股價與成交量' },
            { id: 'dd-surprise-chart', title: '財報預期差' },
            { id: 'dd-solvency-chart', title: '現金與負債' },
            { id: 'dd-efficiency-chart', title: '資本回報效率' }
        ];

        for (const item of canvasIds) {
            const canvas = document.getElementById(item.id);
            const card = canvas?.closest('.dd-chart-card');
            if (canvas && canvas.toDataURL && canvas.style.display !== 'none' &&
                (!card || getComputedStyle(card).display !== 'none')) {
                chartData.push({
                    title: item.title,
                    image: canvas.toDataURL('image/png')
                });
            }
        }

        // 🌟🌟 4. 新增：收集聊天室的 QA 紀錄 🌟🌟
        let chatHistoryText = "";
        const chatContainer = document.getElementById('dd-chat-messages');

        if (chatContainer && chatContainer.children.length > 0) {
            chatHistoryText += "\n\n## 💬 附錄：CIO 深度問答紀錄\n\n";

            Array.from(chatContainer.children).forEach(msg => {
                // 複製一個節點來操作，避免破壞網頁原本的畫面
                let clone = msg.cloneNode(true);

                // 【核心修復】將 HTML 表格還原成 Markdown 格式
                clone.querySelectorAll('table').forEach(table => {
                    let md = "\n\n";
                    table.querySelectorAll('tr').forEach((row, index) => {
                        let rowText = "|";
                        let cells = row.querySelectorAll('th, td');
                        cells.forEach(c => { rowText += ` ${c.innerText.trim()} |`; });
                        md += rowText + "\n";
                        // 加上表頭的分隔線
                        if (index === 0) {
                            md += "|" + Array.from(cells).map(() => "---|").join("") + "\n";
                        }
                    });
                    md += "\n\n";
                    let textNode = document.createTextNode(md);
                    table.parentNode.replaceChild(textNode, table);
                });

                // 【核心修復】將 HTML 條列式還原，避免壓扁
                clone.querySelectorAll('li').forEach(li => {
                    let textNode = document.createTextNode("- " + li.innerText + "\n");
                    li.parentNode.replaceChild(textNode, li);
                });

                const text = clone.innerText || clone.textContent;
                if (!text.trim() || text.includes("您好，我是海川 AI 投資長")) return;

                const isUser = msg.className.includes('user') || msg.style.textAlign === 'right' || text.startsWith('🙋');
                let cleanText = text.replace(/🙋‍♂️|🤖|💬|💡|您的提問：|CIO 分析：/g, '').trim();

                // 標記 Q 與 A 讓後端可以辨識
                if (isUser) {
                    chatHistoryText += `**Q：** ${cleanText}\n\n`;
                } else {
                    chatHistoryText += `**A：**\n${cleanText}\n\n---\n\n`;
                }
            });
        }

        // 🌟 5. 將原版報告與聊天紀錄合併
        const combinedReportContent = window.currentReportContent + "\n\n" + chatHistoryText;

        // 6. 呼叫我們自己寫的 Python API
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/generate_native_pdf` : '/api/generate_native_pdf';

        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                symbol: symbol,
                report_content: combinedReportContent, // 👈 傳送合併後的心血
                charts: chartData,
                destination: destination
            })
        });

        if (!response.ok) {
            const result = await response.json().catch(() => ({}));
            throw new Error(result.error || "未知錯誤");
        }
        if (destination === 'local') {
            if (!response.headers.get('Content-Type')?.includes('application/pdf')) {
                throw new Error('伺服器尚未啟用電腦下載功能，請更新並重啟 API 服務。');
            }
            const pdfBlob = await response.blob();
            const downloadUrl = URL.createObjectURL(pdfBlob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = `${symbol}_CIO_DeepDive_${new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Taipei' }).replaceAll('-', '')}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);
        } else {
            await response.json();
            alert('PDF 已儲存至 Synology 雲端同步資料夾。');
        }

    } catch (error) {
        console.error("PDF 匯出失敗:", error);
        alert(`❌ 匯出失敗：${error.message}`);
    } finally {
        // 恢復按鈕狀態
        buttonLabels.forEach(([button, label]) => {
            button.innerHTML = label;
            button.disabled = false;
        });
    }
}

// ==========================================
// ✨ 華爾街進階數據卡片模組渲染邏輯
// ==========================================
let widgetConsensusChart = null;
let widgetProductChart = null;
let widgetGeoChart = null;

function renderPremiumWidgets(rawData) {
    const container = document.getElementById('dd-premium-widgets');
    if (!container) return;
    const isTaiwan = rawData.market === 'TW';
    container.classList.toggle('dd-taiwan-revenue-only', isTaiwan);

    // 🌟 升級版防呆：只要有「估值共識」、「營收拆解」或「內部人交易」其中一項進階數據，就顯示區塊
    if (
        (!isTaiwan && rawData.wall_street_consensus) ||
        rawData.revenue_breakdown ||
        (!isTaiwan && rawData.insider_transactions && rawData.insider_transactions.length > 0)
    ) {
        container.style.display = 'grid';
    } else {
        container.style.display = 'none';
        return;
    }

    // 依序呼叫三個子渲染函式，繪製各自的卡片
    if (!isTaiwan) renderValuationAndConsensus(rawData);
    renderRevenueBreakdown(rawData);
    if (!isTaiwan) renderSmartMoneyList(rawData);
}

function renderValuationAndConsensus(rawData) {
    // ==========================================
    // 1. 處理 DCF 溫度計 (優化極端值的視覺呈現)
    // ==========================================
    const price = rawData.price;
    const dcf = rawData.dcf;

    if (price && dcf && dcf > 0) {
        document.getElementById('widget-current-price').innerText = `$${price.toFixed(2)}`;
        document.getElementById('widget-dcf-price').innerText = `理論 $${dcf.toFixed(2)}`;

        const isOvervalued = price > dcf;

        // 🌟 視覺優化：當溢價太過極端(大於 5 倍)時，稍微收斂視覺比例，防止黃線被擠成 1 像素
        let visualPrice = price;
        let visualDcf = dcf;
        if (price / dcf > 5) visualDcf = price / 5;
        if (dcf / price > 5) visualPrice = dcf / 5;

        const maxVal = Math.max(visualPrice, visualDcf) * 1.15; // 留 15% 邊距
        const pricePct = Math.min((visualPrice / maxVal) * 100, 100);
        const dcfPct = Math.min((visualDcf / maxVal) * 100, 100);

        setTimeout(() => {
            const barEl = document.getElementById('widget-dcf-bar');
            if (barEl) {
                barEl.style.width = `${pricePct}%`;
                barEl.style.background = isOvervalued ? '#e74c3c' : '#27ae60';
            }
            const markerEl = document.getElementById('widget-price-marker');
            if (markerEl) {
                markerEl.style.left = `${dcfPct}%`;
            }
        }, 100);

        // 真實的數字與溢價百分比依然使用原本的 precise 數字計算
        const diff = ((price - dcf) / dcf) * 100;
        const statusEl = document.getElementById('widget-dcf-status');
        if (statusEl) {
            if (isOvervalued) {
                statusEl.innerHTML = `⚠️ 估值溢價 <span style="font-weight:bold;">${Math.abs(diff).toFixed(1)}%</span>`;
                statusEl.style.color = "#e74c3c";
            } else {
                statusEl.innerHTML = `✅ 低估安全邊際 <span style="font-weight:bold;">${Math.abs(diff).toFixed(1)}%</span>`;
                statusEl.style.color = "#27ae60";
            }
        }
    }

    // ==========================================
    // 2. 處理機構共識甜甜圈圖 (包含完美防呆佔位符)
    // ==========================================
    const consensus = rawData.wall_street_consensus || {};
    const labelEl = document.getElementById('widget-consensus-label');
    const chartCanvas = document.getElementById('widget-consensus-chart');
    const chartContainer = chartCanvas ? chartCanvas.parentElement : null;

    if (consensus.consensus) {
        // --- 有資料時：正常繪製圓餅圖 ---
        if (labelEl) {
            labelEl.innerText = consensus.consensus.toUpperCase();
            if (consensus.consensus.includes('Buy')) labelEl.style.background = "#27ae60";
            else if (consensus.consensus.includes('Sell')) labelEl.style.background = "#e74c3c";
            else labelEl.style.background = "#f0b90b";
        }

        const buy = (consensus.strongBuy || 0) + (consensus.buy || 0);
        const hold = consensus.hold || 0;
        const sell = (consensus.sell || 0) + (consensus.strongSell || 0);

        // 確保使用全域變數 window.widgetConsensusChart 來管理實例
        if (window.widgetConsensusChart) window.widgetConsensusChart.destroy();

        // 恢復 Canvas 顯示，並移除 Placeholder
        if (chartCanvas) chartCanvas.style.display = 'block';
        if (chartContainer) {
            const placeholder = chartContainer.querySelector('.consensus-placeholder');
            if (placeholder) placeholder.remove();
        }

        if (buy > 0 || hold > 0 || sell > 0) {
            window.widgetConsensusChart = new Chart(chartCanvas, {
                type: 'doughnut',
                data: {
                    labels: ['Buy', 'Hold', 'Sell'],
                    datasets: [{
                        data: [buy, hold, sell],
                        backgroundColor: ['#27ae60', '#f0b90b', '#e74c3c'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: { legend: { display: false }, tooltip: { enabled: true } }
                }
            });
        }
    } else {
        // --- 無資料時：畫一個 CSS 灰色空心圓來佔位 ---
        if (labelEl) {
            labelEl.innerText = '無評級';
            labelEl.style.background = '#444';
            labelEl.style.color = '#aaa';
        }

        if (chartContainer) {
            // 隱藏真正的 Canvas
            if (chartCanvas) chartCanvas.style.display = 'none';

            // 加入一個超有質感的 CSS 空心圓佔位符 (防重複加入)
            if (!chartContainer.querySelector('.consensus-placeholder')) {
                const placeholder = document.createElement('div');
                placeholder.className = 'consensus-placeholder';
                placeholder.style.cssText = `
                    width: 100%; 
                    height: 100%; 
                    border: 8px solid #333; 
                    border-radius: 50%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    box-sizing: border-box;
                    color: #666;
                    font-size: 11px;
                    font-weight: bold;
                    text-align: center;
                    line-height: 1.2;
                `;
                placeholder.innerHTML = '無分析師<br>共識';
                chartContainer.appendChild(placeholder);
            }
        }
    }
}

function renderRevenueBreakdown(rawData) {
    const bd = rawData.revenue_breakdown || {};
    const isReportedShare = bd.measurement === 'reported_share_percent';
    const displaySegment = name => isReportedShare ? ({
        'Mobile Phone': '手機', 'Smart Edge Platforms': '智慧邊緣平台', 'Power IC': '電源 IC'
    }[name] || name) : name;
    const colors = ['#e67e22', '#f0b90b', '#b56b32', '#8c755e', '#6f6256', '#95a5a6'];
    const normalize = (rows) => (Array.isArray(rows) ? rows : [])
        .filter(row => row && /^\d{4}-\d{2}-\d{2}$/.test(row.date) && row.data && typeof row.data === 'object')
        .filter(row => Object.values(row.data).some(value => typeof value === 'number' && Number.isFinite(value) && value > 0))
        .sort((a, b) => b.date.localeCompare(a.date));
    const productRows = normalize(bd.product);
    const geoRows = normalize(bd.geographic);
    const controls = document.getElementById('revenue-history-controls');
    const note = document.getElementById('revenue-history-note');
    const sourceInfo = document.getElementById('revenue-source-info');
    const officialLink = (row) => {
        if (!row?.source_url || !isReportedShare) return null;
        try {
            const url = new URL(row.source_url);
            return url.protocol === 'https:' && url.hostname === 'www.mediatek.com'
                ? `${url.href}#page=${Number(row.source_page) || 1}` : null;
        } catch { return null; }
    };
    if (sourceInfo) {
        sourceInfo.replaceChildren();
        if (isReportedShare) {
            sourceInfo.append(document.createTextNode(bd.source_note || '公司官方法說簡報；占比為四捨五入的百分比，並非營收金額。'));
            const latest = productRows[0];
            const url = officialLink(latest);
            if (url) {
                sourceInfo.append(document.createTextNode(' '));
                const link = document.createElement('a');
                link.href = url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = `查看 ${latest.date} 原始簡報第 ${latest.source_page} 頁 ↗`;
                sourceInfo.appendChild(link);
            }
        }
    }

    const windowStart = (range) => {
        const today = new Date();
        const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        if (range === 'ytd') return `${today.getFullYear()}-01-01`;
        if (range === '1y') start.setFullYear(start.getFullYear() - 1);
        else start.setMonth(start.getMonth() - ({ '1m': 1, '3m': 3, '6m': 6 }[range] || 12));
        return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(start.getDate()).padStart(2, '0')}`;
    };

    const drawSeries = (kind, rows, range) => {
        const canvas = document.getElementById(`widget-${kind}-chart`);
        const wrapper = document.getElementById(`${kind === 'product' ? 'product' : 'geo'}-chart-wrapper`);
        const label = document.getElementById(`${kind === 'product' ? 'product' : 'geo'}-chart-label`);
        const trend = document.getElementById(`${kind}-revenue-trend`);
        if (!canvas || !wrapper || !trend) return;
        const oldChart = kind === 'product' ? widgetProductChart : widgetGeoChart;
        if (oldChart) oldChart.destroy();
        const empty = wrapper.parentElement.querySelector(`.no-data-msg-${kind}`);
        if (empty) empty.remove();
        trend.replaceChildren();
        if (!rows.length) {
            wrapper.style.display = 'none';
            const msg = document.createElement('p');
            msg.className = `no-data-msg-${kind}`;
            msg.style.cssText = 'color:#aaa; flex:1; text-align:center; font-size:12px;';
            msg.textContent = kind === 'product' ? '無產品分類數據' : (isReportedShare ? '此官方簡報未提供可核對的地區分類' : '無地區營收數據');
            wrapper.parentElement.appendChild(msg);
            if (kind === 'product') widgetProductChart = null;
            else widgetGeoChart = null;
            return;
        }
        wrapper.style.display = 'flex';
        // 圓餅圖固定顯示最新可用期別；下方才是所選時間窗內的變化。
        const latest = rows[0];
        const ranked = Object.entries(latest.data)
            .filter(([, value]) => typeof value === 'number' && Number.isFinite(value) && value > 0)
            .sort((a, b) => b[1] - a[1]);
        const topNames = ranked.slice(0, 5).map(([name]) => name);
        const pieLabels = [...topNames];
        const pieValues = topNames.map(name => latest.data[name]);
        const other = ranked.slice(5).reduce((sum, [, value]) => sum + value, 0);
        if (other) { pieLabels.push('其他'); pieValues.push(other); }
        const chart = new Chart(canvas.getContext('2d'), {
            type: 'pie',
            data: { labels: pieLabels.map(displaySegment), datasets: [{ data: pieValues, backgroundColor: colors, borderWidth: 1, borderColor: '#1a1a1a' }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: context => {
                    const total = context.dataset.data.reduce((sum, value) => sum + value, 0);
                    return ` ${context.label}: ${isReportedShare ? `${context.raw}%（公司公布，四捨五入）` : `${(context.raw / total * 100).toFixed(1)}%`}`;
                } } }
            } }
        });
        if (kind === 'product') widgetProductChart = chart;
        else widgetGeoChart = chart;
        label.textContent = `${kind === 'product' ? '產品' : '地區'}佔比 · ${latest.date} ${latest.period || ''}`;

        const start = windowStart(range);
        const quarterly = rows.filter(row => /^Q[1-4]$/.test(row.period || ''));
        const inRange = quarterly.filter(row => row.date >= start).reverse();
        const summary = document.createElement('p');
        summary.className = 'revenue-history-summary';
        summary.textContent = inRange.length === 0
            ? (quarterly.length === 0
                ? `此舊報告沒有季度歷史資料；圓餅圖為 ${latest.date} ${latest.period || ''}。請重新分析取得季度資料。`
                : `此期間無新季度資料；圓餅圖為最近可用期別 ${latest.date}。`)
            : inRange.length === 1
                ? `期間內僅 ${inRange[0].date} 一期，無法比較變化。`
                : `期間內 ${inRange.length} 期季度營收結構`;
        trend.appendChild(summary);
        if (!inRange.length) return;
        const names = [...new Set(inRange.flatMap(row => Object.keys(row.data)))];
        const totals = Object.fromEntries(names.map(name => [name, inRange.reduce((sum, row) => sum + (Number(row.data[name]) > 0 ? Number(row.data[name]) : 0), 0)]));
        const ordered = names.sort((a, b) => totals[b] - totals[a]);
        const shown = ordered.slice(0, 5);
        const legend = document.createElement('div');
        legend.className = 'revenue-history-legend';
        shown.forEach((name, index) => {
            const item = document.createElement('span');
            const swatch = document.createElement('i');
            swatch.style.backgroundColor = colors[index];
            item.append(swatch, document.createTextNode(displaySegment(name)));
            legend.appendChild(item);
        });
        if (ordered.length > 5) {
            const item = document.createElement('span');
            const swatch = document.createElement('i');
            swatch.style.backgroundColor = colors[5];
            item.append(swatch, document.createTextNode('其他'));
            legend.appendChild(item);
        }
        trend.appendChild(legend);
        inRange.forEach(row => {
            const total = Object.values(row.data).reduce((sum, value) => sum + (typeof value === 'number' && value > 0 ? value : 0), 0);
            const line = document.createElement('div');
            line.className = 'revenue-history-line';
            const sourceUrl = officialLink(row);
            const date = document.createElement(sourceUrl ? 'a' : 'time');
            date.textContent = row.date;
            if (sourceUrl) {
                date.href = sourceUrl;
                date.target = '_blank';
                date.rel = 'noopener noreferrer';
                date.title = `公司法說簡報第 ${row.source_page} 頁`;
            }
            const bar = document.createElement('div');
            bar.className = 'revenue-history-bar';
            const entries = shown.map(name => [name, row.data[name] || 0]);
            if (ordered.length > 5) entries.push(['其他', ordered.slice(5).reduce((sum, name) => sum + (row.data[name] || 0), 0)]);
            entries.forEach(([name, value], index) => {
                if (!(value > 0)) return;
                const segment = document.createElement('span');
                const pct = value / total * 100;
                segment.style.width = `${pct}%`;
                segment.style.backgroundColor = colors[index];
                segment.title = `${row.date} ${displaySegment(name)}: ${isReportedShare ? `${value}%（公司公布，四捨五入）` : `${pct.toFixed(1)}%`}`;
                bar.appendChild(segment);
            });
            line.append(date, bar);
            trend.appendChild(line);
        });
    };

    const renderRange = (range) => {
        controls?.querySelectorAll('button[data-range]').forEach(button => {
            const active = button.dataset.range === range;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        if (note) note.textContent = isReportedShare
            ? '公司法說簡報季度占比；1M／3M／6M／YTD／1Y 依季度截止日篩選，不代表逐月變化。圓餅圖為最新可用期別。'
            : 'FMP 季度財報口徑；1M／3M／6M／YTD／1Y 依財報期間截止日篩選，並非逐月營收。圓餅圖為最新可用期別。';
        drawSeries('product', productRows, range);
        drawSeries('geo', geoRows, range);
    };
    if (controls) controls.onclick = event => {
        const button = event.target.closest('button[data-range]');
        if (button && controls.contains(button)) renderRange(button.dataset.range);
    };
    renderRange('1y');
}

function renderSmartMoneyList(rawData) {
    const listContainer = document.getElementById('widget-smart-money-list');
    if (!listContainer) return;

    let html = '';
    const insiders = rawData.insider_transactions || [];

    // 這裡我們取內部人交易，如果後續端點有抓國會議員，也可以合併進來
    if (insiders.length === 0) {
        listContainer.innerHTML = '<div style="text-align: center; color: #666; margin-top: 20px;">近期無內部人或國會議員交易紀錄</div>';
        return;
    }

    insiders.slice(0, 8).forEach(t => {
        // 🌟 升級版防呆寫法：涵蓋 FMP 常見的 Acquisition (A) 與 Award
        let typeStrLower = t.transactionType ? t.transactionType.toLowerCase() : "";
        // FMP API 有時會有拼字錯誤 (acquistionOrDisposition)，我們兩者都兼容
        let acqDisp = t.acquistionOrDisposition || t.acquisitionOrDisposition || "";

        let isBuy = typeStrLower.includes('buy') ||
            typeStrLower.includes('purchase') ||
            typeStrLower.includes('award') ||
            acqDisp === 'A';

        let color = isBuy ? '#27ae60' : '#e74c3c';
        let action = isBuy ? '買進' : '賣出';

        let date = t.transactionDate ? t.transactionDate.split(' ')[0] : 'N/A';
        let name = t.reportingName || t.typeOfOwner || '內部高層';
        let shares = t.securitiesTransacted ? t.securitiesTransacted.toLocaleString() : 0;

        html += `
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #333; padding-bottom: 6px; margin-bottom: 6px;">
            <div>
                <span style="color: ${color}; font-weight: bold; border: 1px solid ${color}; padding: 1px 4px; border-radius: 3px; font-size: 11px; margin-right: 8px;">${action}</span>
                <span style="color: #ddd;">${name}</span>
            </div>
            <div style="text-align: right;">
                <span style="color: #aaa;">${shares} 股</span><br>
                <span style="color: #666; font-size: 11px;">${date}</span>
            </div>
        </div>`;
    });

    listContainer.innerHTML = html;
}

// ==========================================
// 即時新聞清單、搜尋與分頁邏輯
// ==========================================
let currentNewsPage = 1;
let totalNewsPages = 1;
let currentNewsQuery = ''; // 🌟 記住目前的搜尋字詞

function escapeMarketNewsHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function safeMarketNewsUrl(value) {
    try {
        const url = new URL(String(value || ''), window.location.origin);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : '#';
    } catch (_) {
        return '#';
    }
}

async function loadMarketNews(page, query = '') {
    const container = document.getElementById('news-list-container');
    const prevBtn = document.getElementById('news-prev-btn');
    const nextBtn = document.getElementById('news-next-btn');
    const pageInfo = document.getElementById('news-page-info');

    if (!container) return;

    container.setAttribute('aria-busy', 'true');
    container.innerHTML = '<div class="market-news-state">正在取得最新市場消息…</div>';
    prevBtn.disabled = true;
    nextBtn.disabled = true;

    try {
        // 🌟 網址帶上 query 參數
        const targetUrl = typeof baseUrl !== 'undefined'
            ? `${baseUrl}/api/market_news?page=${page}&query=${encodeURIComponent(query)}`
            : `/api/market_news?page=${page}&query=${encodeURIComponent(query)}`;

        const response = await fetch(targetUrl);

        if (!response.ok) throw new Error('API Error');
        const data = await response.json();

        currentNewsPage = data.current_page;
        totalNewsPages = data.total_pages;

        if (Array.isArray(data.news) && data.news.length > 0) {
            let html = '';
            data.news.forEach(news => {
                const symbol = escapeMarketNewsHtml(news.symbol || 'MARKET');
                const date = escapeMarketNewsHtml(news.date || '時間未提供');
                const source = escapeMarketNewsHtml(news.source || 'FMP');
                const title = escapeMarketNewsHtml(news.title || '未命名市場消息');
                const summary = escapeMarketNewsHtml(news.summary || '暫無摘要');
                const url = safeMarketNewsUrl(news.url);
                const scoreBadge = Number(news.score) >= 80 ? '<span class="market-news-priority">重要</span>' : '';

                html += `
                <article class="market-news-item">
                    <div class="market-news-meta">
                        <span class="market-news-symbol">${symbol}</span>
                        <time>${date}</time>
                        <span class="market-news-source">${source}</span>
                        ${scoreBadge}
                    </div>
                    <h4><a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a></h4>
                    <p>${summary}</p>
                </article>`;
            });
            container.innerHTML = html;
        } else {
            const safeQuery = escapeMarketNewsHtml(query);
            container.innerHTML = `<div class="market-news-state">找不到與「<strong>${safeQuery || '目前條件'}</strong>」相關的新聞。</div>`;
        }

        pageInfo.innerText = `第 ${currentNewsPage} 頁 / 共 ${totalNewsPages} 頁`;
        prevBtn.disabled = !data.has_prev;
        nextBtn.disabled = !data.has_next;

    } catch (error) {
        console.error('新聞載入失敗:', error);
        container.innerHTML = '<div class="market-news-state market-news-state-error">目前無法載入新聞，請稍後再試。</div>';
    } finally {
        container.setAttribute('aria-busy', 'false');
    }
}

// 🌟 供搜尋按鈕呼叫
function executeNewsSearch() {
    const input = document.getElementById('news-search-input');
    if (!input) return;
    currentNewsQuery = input.value.trim();
    loadMarketNews(1, currentNewsQuery); // 搜尋時永遠從第 1 頁開始
}

// 🌟 翻頁時記得帶上目前的搜尋字詞
function changeNewsPage(direction) {
    const newPage = currentNewsPage + direction;
    if (newPage >= 1 && newPage <= totalNewsPages) {
        loadMarketNews(newPage, currentNewsQuery);
    }
}

// 網頁一載入，立刻啟動
document.addEventListener('DOMContentLoaded', () => {
    // 綁定 Enter 鍵觸發搜尋
    const newsInput = document.getElementById('news-search-input');
    if (newsInput) {
        newsInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                executeNewsSearch();
            }
        });
    }

    if (typeof loadMarketNews === 'function') {
        loadMarketNews(1, ''); // 初始載入無過濾條件
    }
});

// ==========================================
// 🌟 視角切換遙控器 (保留狀態，不重整網頁)
// ==========================================
function switchView(targetView, event) {
    if (event) event.preventDefault();

    const newsSection = document.getElementById('daily-briefing-section');
    const mainContent = document.getElementById('dd-main-content');
    const screenerContent = document.getElementById('dd-screener-content');
    const trumpContent = document.getElementById('dd-trump-content');
    const emptyState = document.getElementById('dd-empty-state');
    const sentimentContent = document.getElementById('dd-sentiment-content');
    const returnAnalysisBtn = document.getElementById('nav-analysis-btn');

    // 強制解除搜尋框鎖定
    const searchInput = document.getElementById('dd-stock-input');
    const analyzeBtn = document.querySelector('.btn-analyze') || document.querySelector('button[onclick="runDeepDive()"]');
    if (searchInput) { searchInput.disabled = false; searchInput.style.opacity = '1'; searchInput.placeholder = "ENTER SYMBOL (E.G. AAPL)"; }
    if (analyzeBtn) { analyzeBtn.disabled = false; analyzeBtn.style.opacity = '1'; }

    if (targetView === 'news') {
        updateNavButtons('nav-news-btn'); // 👈 新聞按鈕亮燈

        if(mainContent) mainContent.style.display = 'none';
        if(screenerContent) screenerContent.style.display = 'none';
        if(trumpContent) trumpContent.style.display = 'none';
        if(sentimentContent) sentimentContent.style.display = 'none';

        if(newsSection) newsSection.style.display = '';
        if(emptyState) emptyState.style.display = '';
        if (window.currentReportContent && returnAnalysisBtn) {
            returnAnalysisBtn.style.display = 'inline-block';
        } else if (returnAnalysisBtn) {
            returnAnalysisBtn.style.display = 'none';
        }
    } else if (targetView === 'analysis') {
        updateNavButtons(null); // 👈 返回首頁分析，按鈕全熄滅

        if (returnAnalysisBtn) returnAnalysisBtn.style.display = 'none';
        if (newsSection) newsSection.style.display = 'none';
        if(sentimentContent) sentimentContent.style.display = 'none';

        if(window.currentReportContent) {
            if(emptyState) emptyState.style.display = 'none';
            if(mainContent) mainContent.style.display = '';
        } else {
            if(mainContent) mainContent.style.display = 'none';
            if(emptyState) emptyState.style.display = '';
        }
    }
}
// ==========================================
// 📜 全域共用歷史紀錄管理系統 (Database Backend)
// ==========================================

// 1. 打開歷史紀錄面板 (向伺服器要資料)
async function openHistoryModal(event) {
    if (event) event.preventDefault();
    const modal = document.getElementById('history-modal');
    const container = document.getElementById('history-list-container');
    if (!modal || !container) return;

    modal.style.display = 'flex';
    container.innerHTML = '<p style="color: #888; text-align: center; margin: 30px 0;"><i class="fas fa-spinner fa-spin"></i> 正在從雲端智庫讀取紀錄...</p>';

    try {
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/history/list` : '/api/history/list';
        const response = await fetch(targetUrl);
        const history = await response.json();

        if (history.length === 0) {
            container.innerHTML = '<p style="color: #888; text-align: center; margin: 30px 0;">智庫中目前尚無任何分析紀錄。</p>';
        } else {
            let html = '';
            history.forEach(item => {
                html += `
                <div style="background: #2a2a2a; border: 1px solid #444; border-radius: 8px; padding: 15px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; transition: 0.2s; cursor: pointer;" onmouseover="this.style.borderColor='#f0b90b'" onmouseout="this.style.borderColor='#444'" onclick="restoreFromHistory(${item.id})">
                    <div>
                        <strong style="color: #f0b90b; font-size: 18px;">${item.symbol}</strong>
                        <!-- 🌟 修正這裡：把 (UTC) 換成 (台灣時間) -->
                        <div style="color: #888; font-size: 12px; margin-top: 4px;">📅 全域分析時間：${item.date} (台灣時間)</div>
                    </div>
                    <button style="background: #3498db; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 12px;">
                        載入還原 ⚡
                    </button>
                </div>
                `;
            });
            container.innerHTML = html;
        }
    } catch (error) {
        console.error("讀取歷史清單失敗:", error);
        container.innerHTML = '<p style="color: #e74c3c; text-align: center; margin: 30px 0;">連線伺服器失敗，無法讀取紀錄。</p>';
    }
}

// 2. 關閉面板
function closeHistoryModal() {
    const modal = document.getElementById('history-modal');
    if (modal) modal.style.display = 'none';
}

// 3. 從雲端抓取詳細數據並一鍵還原 (Zero-API Cost Restoration)
// 3. 從雲端抓取詳細數據並一鍵還原 (Zero-API Cost Restoration)
async function restoreFromHistory(historyId) {
    // 1. 先關閉彈窗，顯示 Loading 畫面 (此時先不切換 View)
    closeHistoryModal();

    const loadingScreen = document.getElementById('dd-loading-screen');
    const loadingText = document.getElementById('dd-loading-text');
    const reportContainer = document.getElementById('dd-report-container');

    if (loadingScreen) loadingScreen.style.display = 'flex';
    if (loadingText) loadingText.innerText = `⚡ 正在從雲端智庫下載並還原數據...`;
    if (reportContainer) reportContainer.innerHTML = "";

    try {
        // 2. 向後端請求完整的報告與 JSON 數據
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/history/${historyId}` : `/api/history/${historyId}`;
        const response = await fetch(targetUrl);
        const item = await response.json();

        if (item.error) throw new Error(item.error);

        // 3. 填回搜尋框
        const symbolInput = document.getElementById('dd-stock-input');
        if (symbolInput) symbolInput.value = item.symbol;

        // 4. 設定全域變數
        window.currentDeepDiveData = item.raw_data;
        window.currentReportContent = item.report;

        // 🌟🌟 核心修復：在確定有了 currentReportContent 之後，才呼叫 switchView！
        // 這會確保 dd-main-content 被正確設定為 display: block，讓後面的圖表有空間可以畫 🌟🌟
        switchView('analysis');

        // 5. 渲染 Markdown 與雷達徽章
        renderDeepDiveMarkdown(item.report, reportContainer, item.raw_data);

        // 👇 🌟 核心修復：把這段補上去，歷史紀錄就會重新畫出這三個進階卡片了！
        if (typeof renderPremiumWidgets === 'function') {
            renderPremiumWidgets(item.raw_data);
        }

        // 6. 重啟沙盤監聽
        let currentEps = 0;
        if (item.raw_data.quote && item.raw_data.quote.length > 0 && item.raw_data.quote[0].eps) {
            currentEps = item.raw_data.quote[0].eps;
        } else if (item.raw_data.income_statement && item.raw_data.income_statement.length > 0) {
            currentEps = item.raw_data.income_statement[0].eps;
        } else {
            currentEps = item.raw_data.eps || 1;
        }

        let currentPrice = 1;
        if (item.raw_data.quote && item.raw_data.quote.length > 0 && item.raw_data.quote[0].price) {
            currentPrice = item.raw_data.quote[0].price;
        } else {
            currentPrice = item.raw_data.price || 1;
        }

        let currentPe = (currentEps > 0) ? (currentPrice / currentEps).toFixed(1) : "N/A";

        if (typeof initScenarioModeling === 'function') {
            initScenarioModeling(currentEps, currentPrice, currentPe);
        }

        // 7. 重繪圖表 (此時容器已經被 switchView 撐開，Chart.js 就不會縮成一點了)
        if (loadingText) loadingText.innerText = "正在重建視覺化圖表...";
        window.deepDiveChartInstances = window.deepDiveChartInstances || {};

        await Promise.all([
            drawValuationChart(item.symbol),
            drawInsiderChart(item.raw_data.insider_transactions),
            drawMarginsChart(item.symbol),
            drawGrowthChart(item.symbol),
            drawCashflowChart(item.symbol),
            drawTechChart(item.symbol),
            drawSurpriseChart(item.symbol),
            drawSolvencyChart(item.symbol),
            drawEfficiencyChart(item.symbol)
        ]);

        if (typeof attachChartClickListeners === 'function') attachChartClickListeners();
        initDeepDiveChat(item.symbol);

    } catch (error) {
        console.error("還原歷史失敗:", error);
        alert(`還原失敗: ${error.message}`);
    } finally {
        if (loadingScreen) loadingScreen.style.display = 'none';
        const returnAnalysisBtn = document.getElementById('nav-analysis-btn');
        if (returnAnalysisBtn) returnAnalysisBtn.style.display = 'none';
    }
}

/* ==========================================================================
   🔮 美股情緒矩陣 (Sentiment Matrix) 核心邏輯
   ========================================================================== */
let sentimentMixedChartInstance = null;
let liquidityVolChartInstance = null;
let drawdownStressChartInstance = null;
let retailSpecChartInstance = null;
let macroChartInstance = null;
let sectorChartInstance = null;
let globalSectorData = [];
let currentSectorTimeframe = '1D';

// Only charts inside the sentiment workspace receive its dark theme.
if (typeof Chart !== 'undefined') {
    Chart.register({
        id: 'sentimentWorkspaceTheme',
        beforeInit(chart) {
            if (!chart.canvas?.closest('#dd-sentiment-content')) return;
            const options = chart.options;
            options.color = '#c7d2df';
            options.plugins ??= {};
            options.plugins.legend ??= {};
            options.plugins.legend.labels = {...options.plugins.legend.labels, color: '#c7d2df'};
            Object.values(options.scales || {}).forEach(scale => {
                scale.ticks = {...scale.ticks, color: '#aebdcb'};
                scale.grid = {...scale.grid, color: 'rgba(160, 179, 199, 0.13)'};
                scale.border = {...scale.border, color: '#354352'};
                if (scale.title) scale.title.color = '#aebdcb';
            });
        },
        beforeUpdate(chart) {
            if (!chart.canvas?.closest('#dd-sentiment-content')) return;
            Object.values(chart.scales || {}).forEach(scale => {
                if (scale.options.ticks) scale.options.ticks.color = '#aebdcb';
                if (scale.options.grid) scale.options.grid.color = 'rgba(160, 179, 199, 0.13)';
                if (scale.options.border) scale.options.border.color = '#354352';
            });
        }
    });
}

let twSentimentGaugeInstance = null;
let twMixedChartInstance = null;

// 1. 🚨 終極切換總管：解決 Chart.js 空白渲染與雙核資料觸發問題
function toggleSentimentMatrix() {
    const sentimentContent = document.getElementById('dd-sentiment-content');
    const emptyState = document.getElementById('dd-empty-state');
    const mainContent = document.getElementById('dd-main-content');
    const screenerContent = document.getElementById('dd-screener-content');
    const trumpContent = document.getElementById('dd-trump-content');

    const searchInput = document.getElementById('dd-stock-input');
    const analyzeBtn = document.querySelector('.btn-analyze') || document.querySelector('button[onclick="runDeepDive()"]');
    if (searchInput) { searchInput.disabled = false; searchInput.style.opacity = '1'; searchInput.placeholder = "ENTER SYMBOL (E.G. AAPL)"; }
    if (analyzeBtn) { analyzeBtn.disabled = false; analyzeBtn.style.opacity = '1'; }

    updateNavButtons('sentiment-toggle-btn'); // 👈 情緒矩陣亮燈

    if (emptyState) emptyState.style.display = 'none';
    if (mainContent) mainContent.style.display = 'none';
    if (screenerContent) screenerContent.style.display = 'none';
    if (trumpContent) trumpContent.style.display = 'none';

    if (sentimentContent) {
        sentimentContent.style.display = 'flex';
    }

    setTimeout(() => {
        if (typeof loadSentimentMatrixData === 'function') loadSentimentMatrixData();
        if (typeof loadTWSentimentMatrixData === 'function') loadTWSentimentMatrixData();
        if (typeof loadAdvancedLiquidityData === 'function') loadAdvancedLiquidityData();
    }, 150);
}
// ==========================================
// 🇺🇸 美股核心邏輯區
// ==========================================
async function loadSentimentMatrixData() {
    const tableBody = document.getElementById('sentiment-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="6" style="padding: 30px; text-align: center; color: #6e685c;"><i class="fas fa-spinner fa-spin"></i> 正在撈取美股數據...</td></tr>';

    try {
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/sentiment_history` : '/api/sentiment_history';
        const response = await fetch(targetUrl);
        const data = await response.json();

        if (data && data.length > 0) {
            renderSentimentTable(data);
            const latestRecord = data[0];
            const rawObj = JSON.parse(latestRecord.raw_data_json || "{}");

            // 填入頂部報價
            document.getElementById('daily-report-date').innerText = latestRecord.date_str;
            document.getElementById('daily-spy-close').innerText = Number.isFinite(Number(rawObj['真實收盤價'])) && rawObj['真實收盤價'] != null ? Number(rawObj['真實收盤價']).toFixed(2) : '--';

            const changeSpan = document.getElementById('daily-spy-change');
            const changeVal = parseFloat(latestRecord.market_change_pct || 0);
            changeSpan.innerText = (changeVal > 0 ? '+' : '') + latestRecord.market_change_pct;
            changeSpan.style.color = changeVal > 0 ? '#3e7d5c' : '#b0532f';

            document.getElementById('daily-spy-ytd').innerText = `YTD: ${rawObj['YTD'] || '—'}`;

            document.getElementById('daily-spy-volume').innerText = `成交量: ${rawObj['市場量能'] || '資料未提供'}`;
            if (rawObj['三大指數']) {
                const ndx = rawObj['三大指數']['NASDAQ'];
                const vix = rawObj['三大指數']['VIX'];
                document.getElementById('daily-ndx-close').innerText = `Nasdaq: ${ndx == null ? '—' : Number(ndx).toFixed(2)}`;
                document.getElementById('daily-vix-close').innerText = `VIX: ${vix == null ? '—' : Number(vix).toFixed(2)}`;
            }

            // ==========================================
            // 🚀 核心升級對接：將後端新算出的美股量化指標填入 HTML
            // ==========================================
            if(document.getElementById('us-regime-status')) {
                // 後端傳來的格式如："熊市高波 (近30日波動率飆升至 95% 極端高位)"
                const regimeFull = rawObj['市場波動狀態'] || rawObj['馬爾可夫狀態'] || '--';
                const parts = regimeFull.split(' (');
                const mainText = parts[0]; // 熊市高波
                const subText = parts[1] ? parts[1].replace(')', '') : '--'; // 近30日波動率...

                document.getElementById('us-regime-status').innerText = mainText;
                document.getElementById('us-regime-status').style.color = mainText.includes('熊') || mainText.includes('恐慌') ? '#b0532f' : '#2b261c';

                const subEl = document.getElementById('us-regime-sub');
                if (subEl) subEl.innerHTML = `↳ 近30日: <span style="color: ${mainText.includes('熊') ? '#b0532f' : '#888'}">${subText}</span>`;
            }

            if(document.getElementById('us-breadth-status')) {
                // 後端傳來的格式如："嚴重背離 (近30日巨頭拉抬掩護出貨，剪刀差 +3.5%)"
                const breadthFull = rawObj['巨頭遮罩效應'] || '--';
                const parts = breadthFull.split(' (');
                const mainText = parts[0];
                const subText = parts[1] ? parts[1].replace(')', '') : '剪刀差處於安全區間';

                document.getElementById('us-breadth-status').innerText = mainText;
                document.getElementById('us-breadth-status').style.color = mainText.includes('背離') || mainText.includes('出貨') ? '#b0532f' : '#2b261c';

                const subEl = document.getElementById('us-breadth-sub');
                if (subEl) subEl.innerHTML = `↳ 近30日: <span style="color: ${mainText.includes('背離') ? '#b0532f' : '#888'}">${subText}</span>`;
            }

            if(document.getElementById('us-hv20')) {
                const hv20Val = rawObj['真實波動率(HV20)'] || '--';
                document.getElementById('us-hv20').innerText = hv20Val;

                const subEl = document.getElementById('us-hv20-sub');
                if (subEl && hv20Val !== '--') {
                    const num = parseFloat(hv20Val);
                    let statusText = "平穩區間";
                    let colorCode = "#888";
                    if (num >= 25) { statusText = "極端高波 (風控警戒)"; colorCode = "#b0532f"; }
                    else if (num >= 20) { statusText = "高波段 (擴張期)"; colorCode = "#e67e22"; }
                    subEl.innerHTML = `↳ 狀態: <span style="color: ${colorCode}; font-weight:bold;">${statusText}</span>`;
                }
            }

            if(document.getElementById('us-congress-status')) {
                const congress = rawObj['國會議員買進'] || '--';
                const mainText = congress.replace('國會買進: ', '');
                document.getElementById('us-congress-status').innerText = mainText;
                document.getElementById('us-congress-status').style.color = mainText.includes('無') ? '#2b261c' : '#3498db';

                const subEl = document.getElementById('us-congress-sub');
                if (subEl) subEl.innerHTML = `↳ 動向: 近30日內部交易清算`;
            }
            // ==========================================

            // 建議持股水位進度條
            const holdLevel = Number.isFinite(Number(rawObj['建議持股水位'])) ? Number(rawObj['建議持股水位']) : 0;
            const progressBar = document.getElementById('exposure-progress-bar');
            const progressText = document.getElementById('exposure-text');
            if (progressBar && progressText) {
                let barColor = holdLevel < 60 ? '#b0532f' : (holdLevel < 80 ? '#d3bd92' : '#3e7d5c');
                progressBar.style.width = `${holdLevel}%`;
                progressBar.style.backgroundColor = barColor;
                progressText.style.color = barColor;
                progressText.innerText = `${holdLevel.toFixed(1)}%`;
            }

            // 渲染財報與 Mag7
            renderEarningsCalendar(rawObj['未來財報'] || []);
            renderMag7Performance(rawObj['科技七雄'] || []);

            // 渲染板塊輪動 (含預設資料防呆)
            globalSectorData = Array.isArray(rawObj['板塊輪動']) ? rawObj['板塊輪動'] : [];
            drawSectorPerformanceChart(globalSectorData);

            // 渲染新聞與散戶溫度
            const newsFocusContainer = document.getElementById('daily-news-focus-content');
            if (newsFocusContainer) {
                let newsHtml = '<ul style="padding-left: 20px; margin: 0; color: #4a4436;">';
                if (rawObj['核心催化劑']) {
                    rawObj['核心催化劑'].forEach(n => newsHtml += `<li style="margin-bottom: 10px;">${n}</li>`);
                }
                newsHtml += '</ul>';
                if (rawObj['AI新聞點評']) newsHtml += `<div style="margin-top: 20px; padding-top: 15px; border-top: 1px dashed #d3bd92; color: #8a6d3f;"><strong>💡 CIO 總結：</strong>${rawObj['AI新聞點評']}</div>`;
                newsFocusContainer.innerHTML = newsHtml;
            }

            const retailVibeContainer = document.getElementById('daily-retail-vibe-content');
            if (retailVibeContainer) {
                retailVibeContainer.innerHTML = `<p style="margin: 0;">${rawObj['AI散戶溫度'] || '暫無散戶動向數據。'}</p>`;
            }

            const cioCard = document.getElementById('cio-trading-desk-card');
            const cioContent = document.getElementById('cio-trading-desk-content');
            if (cioCard && cioContent && rawObj['CIO實戰點評']) {
                cioContent.innerHTML = rawObj['CIO實戰點評'];
                cioCard.style.display = 'block';
            }

            // ==========================================
            // ✨ 全新升級：實戰動能雷達 (精準渲染 4 大指標)
            // ==========================================

            // 1. 大盤狀態 (從極端標籤讀取)
            const marketCondEl = document.getElementById('radar-market-condition');
            if (marketCondEl) {
                marketCondEl.innerText = rawObj['極端標籤'] || '震盪整理';
            }

            // 2. 最強領漲板塊 (抓取板塊輪動陣列的第一名)
            const topSectorEl = document.getElementById('radar-top-sector');
            if (topSectorEl) {
                if (rawObj['板塊輪動'] && rawObj['板塊輪動'].length > 0) {
                    const topSec = rawObj['板塊輪動'][0];
                    topSectorEl.innerText = `${topSec.sector} (${topSec['1D']})`;
                    topSectorEl.style.color = topSec['1D'].includes('-') ? '#b0532f' : '#3e7d5c';
                } else {
                    topSectorEl.innerText = '尚無板塊數據';
                }
            }

            // 3. VIX 恐慌水位 (直接抓取三大指數並動態上色)
            const radarVixEl = document.getElementById('radar-vix');
            if (radarVixEl && rawObj['三大指數']) {
                const vixRaw = rawObj['三大指數']['VIX'];
                if (vixRaw == null) { radarVixEl.textContent = '資料未提供'; } else {
                const vixVal = Number(vixRaw).toFixed(2);
                let vixComment = "(市場承平)";
                let vixColor = "#3e7d5c";
                if (vixVal > 25) {
                    vixComment = "(極度恐慌)";
                    vixColor = "#b0532f";
                } else if (vixVal > 20) {
                    vixComment = "(警戒狀態)";
                    vixColor = "#e67e22";
                }
                radarVixEl.innerHTML = `<span style="color: ${vixColor};">${vixVal} ${vixComment}</span>`;
                }
            }

            // 4. AI 建議持股水位 (直接反映多因子模型數字)
            const radarExpEl = document.getElementById('radar-exposure');
            if (radarExpEl) {
                const expVal = parseFloat(rawObj['建議持股水位'] || 50).toFixed(1);
                let expColor = expVal < 50 ? '#b0532f' : '#3e7d5c';
                radarExpEl.innerHTML = `<span style="color: ${expColor};">${expVal}%</span>`;
            }
            // ==========================================

            // 畫圖表
            drawBofAGauge(latestRecord.sentiment_score);
            drawSentimentMixedChart(data);

        }
    } catch (error) {
        console.error("US Sentiment Error:", error);
    }
}

// 輔助函式：讓數字平滑增加的動畫特效
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = (progress * (end - start) + start).toFixed(1) + '%';
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// 3. 渲染 15 天歷史表格
function renderSentimentTable(dataArray) {
    if (!document.getElementById('sentiment-tooltip-styles')) {
        const style = document.createElement('style');
        style.id = 'sentiment-tooltip-styles';
        style.innerHTML = `
            .sentiment-hover-cell { position: relative; }
            .sentiment-hover-cell .custom-tooltip-card {
                visibility: hidden;
                opacity: 0;
                position: absolute;
                top: -5px;
                bottom: auto;
                right: 100%;
                margin-right: 12px;          
                width: 360px;
                background: rgba(25, 25, 25, 0.95);
                backdrop-filter: blur(10px);
                border: 1px solid #c2a26d;
                border-radius: 8px;
                padding: 16px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.5); 
                z-index: 99999;
                font-family: inherit;
                font-size: 13.5px;
                line-height: 1.6;
                transition: all 0.2s ease-out;
                pointer-events: none;
            }
            tr:nth-last-child(-n+4) .sentiment-hover-cell .custom-tooltip-card {
                top: auto;
                bottom: -5px;
            }
            .sentiment-hover-cell:hover .custom-tooltip-card {
                visibility: visible;
                opacity: 1;
                transform: translateX(-8px);
            }
        `;
        document.head.appendChild(style);
    }

    const tbody = document.getElementById('sentiment-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    dataArray.forEach(item => {
        let labelColor = '#2b261c';
        let bgOpacity = 'transparent';

        if (item.sentiment_label.includes('恐慌') || item.sentiment_label.includes('恐懼')) {
            labelColor = '#b0532f';
            bgOpacity = 'rgba(176, 83, 47, 0.05)';
        } else if (item.sentiment_label.includes('樂觀')) {
            labelColor = '#3e7d5c';
            bgOpacity = 'rgba(62, 125, 92, 0.05)';
        } else {
            labelColor = '#8a6d3f';
        }

        let dataHtml = "";
        // 🌟 核心修復：把 rawObj 宣告在 try 區塊的外面，讓整段程式碼都能讀取到它！
        let rawObj = {};

        try {
            rawObj = JSON.parse(item.raw_data_json || "{}");

            if (rawObj['三大指數']) {
                const indices = rawObj['三大指數'];
                dataHtml = `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; background: rgba(0,0,0,0.2); padding: 10px; border-radius: 6px; border: 1px solid #444;">
                        <div><span style="color:#aaa; font-size:12px;">S&P 500:</span><br><b style="color:#ddd;">${parseFloat(indices.SP500).toFixed(2)}</b> <span style="color:${(rawObj['大盤表現'] || '').includes('-') ? '#e74c3c' : '#2ecc71'}; font-size:11px;">(${rawObj['大盤表現'] || '--'})</span></div>
                        <div><span style="color:#aaa; font-size:12px;">Nasdaq:</span><br><b style="color:#ddd;">${parseFloat(indices.NASDAQ).toFixed(2)}</b></div>
                        <div><span style="color:#aaa; font-size:12px;">費城半導體:</span><br><b style="color:#ddd;">${parseFloat(indices.SOX).toFixed(2)}</b></div>
                        <div><span style="color:#aaa; font-size:12px;">VIX 恐慌指數:</span><br><b style="color:#f0b90b;">${parseFloat(indices.VIX).toFixed(2)}</b></div>
                    </div>
                `;
            } else if (rawObj['大盤表現']) {
                dataHtml = `<div style="margin-bottom: 6px; color: #ddd;">📈 <b>大盤與量能：</b>${rawObj['大盤表現']} (${rawObj['市場量能'] || 'N/A'})</div>`;
            }

            if (rawObj['核心催化劑']) {
                dataHtml += `<div style="color: #e67e22; margin-top: 8px;">🔥 <b>核心新聞催化劑：</b></div>`;
                dataHtml += `<ul style="margin: 4px 0 0 0; padding-left: 20px; color: #bbb;">`;
                rawObj['核心催化劑'].forEach(news => {
                    dataHtml += `<li style="margin-bottom: 4px;">${news}</li>`;
                });
                dataHtml += `</ul>`;
            }
        } catch(e) {
            dataHtml = `<div style="color: #888;">無詳細底層數據</div>`;
        }

        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid #f0ebe1';
        tr.style.backgroundColor = bgOpacity;
        tr.style.transition = 'background-color 0.2s';
        tr.onmouseover = () => tr.style.backgroundColor = 'rgba(0,0,0,0.05)';
        tr.onmouseout = () => tr.style.backgroundColor = bgOpacity;

        const changeStr = item.market_change_pct || '--';
        const changeColor = changeStr.includes('-') ? '#b0532f' : '#3e7d5c';
        const dateStr = item.date_str ? item.date_str.substring(5) : '--';

        tr.innerHTML = `
            <td style="padding: 12px; font-weight: 500;">${dateStr}</td>
            <td style="padding: 12px; font-weight: bold; color: ${changeColor};">${changeStr}</td>
            
            <!-- 🌟 修正：加入 max-width、隱藏溢出字元，並加上 title 屬性提供懸浮閱讀 -->
            <td style="padding: 12px; font-size: 13px; color: #6e685c; max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: help;" title="${item.derivative_status || '--'}">
                ${item.derivative_status || '--'}
            </td>
            
            <!-- 🌟 修正：加入 max-width、隱藏溢出字元，並加上 title 屬性提供懸浮閱讀 -->
            <td style="padding: 12px; font-size: 13px; color: #6e685c; max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: help;" title="${item.institutional_status || '--'}">
                ${item.institutional_status || '--'}
            </td>
            
            <td style="padding: 12px; font-weight: bold; color: ${labelColor};">${item.sentiment_label || '--'}</td>
            
            <!-- ✨ 懸浮資訊框結構 (維持不變) -->
            <td class="sentiment-hover-cell" style="padding: 12px; text-align: left;">
                <span style="border-bottom: 1px dashed #c2a26d; cursor: help; color: #2b261c;">${item.headline || '--'}</span>
                <div class="custom-tooltip-card">
                    <div style="color: #f0b90b; font-weight: bold; margin-bottom: 8px; font-size: 14.5px;">🤖 CIO 深度推演</div>
                    <div style="color: #eee; margin-bottom: 15px; text-align: justify;">${item.detailed_analysis || '--'}</div>
                    
                    <!-- 🚀 核心升級：新增美股歷史量化指紋 -->
                    <div style="color: #3498db; font-weight: bold; margin-bottom: 8px; font-size: 14.5px; border-top: 1px dashed #555; padding-top: 10px;">📈 總經與流動性特徵</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 12px; background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">
                        <div><span style="color:#aaa; font-size:11px;">波動狀態:</span><br><b style="color:#ddd;">${(rawObj['市場波動狀態'] || rawObj['馬爾可夫狀態'] || '--').split(' ')[0]}</b></div>
                        <div><span style="color:#aaa; font-size:11px;">巨頭遮罩效應:</span><br><b style="color:#ddd;">${(rawObj['巨頭遮罩效應'] || '--').split(' ')[0]}</b></div>
                        <div><span style="color:#aaa; font-size:11px;">真實波動(HV20):</span><br><b style="color:#ddd;">${rawObj['真實波動率(HV20)'] || '--'}</b></div>
                        <div><span style="color:#aaa; font-size:11px;">國會買盤:</span><br><b style="color:#3498db;">${(rawObj['國會議員買進'] || '--').replace('國會買進: ', '')}</b></div>
                    </div>

                    <div style="color: #3498db; font-weight: bold; margin-bottom: 8px; font-size: 14.5px; border-top: 1px dashed #555; padding-top: 10px;">📊 底層觸發數據</div>
                    <div style="text-align: left;">${dataHtml}</div>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 在全域變數區宣告一個變數來追蹤美股儀表板，避免重複渲染疊影
let usSentimentGaugeInstance = null;

function drawBofAGauge(score100) {
    const chartDom = document.getElementById('sentiment-gauge-chart');
    if (!chartDom) return;
    if (usSentimentGaugeInstance) usSentimentGaugeInstance.dispose();
    usSentimentGaugeInstance = null;
    chartDom.textContent = Number.isFinite(Number(score100)) ? `情緒分數 ${Number(score100).toFixed(0)} / 100` : '情緒分數未提供';
}

// 5. 🚀 核心升級：對標 PDF 範例的「雙軸混合圖表 (Mixed Chart)」

function drawSentimentMixedChart(dataArray) {
    const canvas = document.getElementById('sentiment-mixed-chart');
    if (!canvas) return;
    const reversedData = [...dataArray].reverse();
    if (sentimentMixedChartInstance) sentimentMixedChartInstance.destroy();

    sentimentMixedChartInstance = new Chart(canvas, {
        data: {
            labels: reversedData.map(item => item.date_str.substring(5)),
            datasets: [
                { type: 'line', label: '情緒分數', data: reversedData.map(item => item.sentiment_score), borderColor: '#f0a35a', yAxisID: 'y' },
                { type: 'bar', label: '漲跌幅 (%)', data: reversedData.map(item => parseFloat(item.market_change_pct)), backgroundColor: 'rgba(87, 166, 132, 0.7)', yAxisID: 'y1' }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { position: 'left', min: 0, max: 100 }, y1: { position: 'right' } } }
    });
}
/* ==========================================================================
   🦅 下半部：華爾街流動性與聰明錢籌碼追蹤 (Advanced Liquidity & Smart Money)
   ========================================================================== */

async function loadAdvancedLiquidityData() {
    try {
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/us_advanced_liquidity` : '/api/us_advanced_liquidity';

        // 🌟 恢復最單純的 GET 請求，不加任何 headers，徹底避開 OPTIONS 預檢錯誤
        const response = await fetch(targetUrl);

        if (!response.ok) {
            throw new Error(`伺服器回應異常，狀態碼: ${response.status}`);
        }

        const data = await response.json();

        // 歷史資料反轉為由舊到新
        const spyHistory = (data.spy_history || []).reverse();
        const tnxHistory = (data.tnx_history || []).reverse();
        const vixHistory = (data.vix_history || []).reverse();

        // 依序渲染圖表
        drawLiquidityVolumeChart(spyHistory, tnxHistory);
        drawDrawdownStressChart(spyHistory, vixHistory);

        drawMacroEconomicChart(data.macro_gdp || [], data.macro_cpi || []);

    } catch (error) {
        console.error("US Advanced Liquidity Data Error:", error);
    }
}

// 3. 畫圖：S&P 500 量能 vs 10年美債殖利率
function drawLiquidityVolumeChart(spy, tnx) {
    const canvas = document.getElementById('liquidity-volume-chart');
    if (!canvas || spy.length === 0) return;

    const labels = spy.map(d => d.date.substring(5));
    const volumes = spy.map(d => d.volume / 1000000);

    const yields = spy.map(s => {
        const match = tnx.find(t => t.date === s.date);
        return match ? match.close : null;
    });

    if (liquidityVolChartInstance) liquidityVolChartInstance.destroy();

    liquidityVolChartInstance = new Chart(canvas, {
        data: {
            labels: labels,
            datasets: [
                {
                    type: 'line',
                    label: '10年美債殖利率 (%)',
                    data: yields,
                    borderColor: '#b0532f',
                    backgroundColor: '#b0532f',
                    borderWidth: 2,
                    yAxisID: 'y1',
                    tension: 0.2,
                    pointRadius: 0,
                    spanGaps: true // 允許斷線連接
                },
                {
                    type: 'bar',
                    label: 'S&P 500 成交量 (百萬)',
                    data: volumes,
                    backgroundColor: 'rgba(211, 189, 146, 0.5)',
                    yAxisID: 'y',
                    borderRadius: 2
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { display: true, position: 'top', labels: { boxWidth: 12, font: {size: 10} } } },
            scales: {
                x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } },
                y: { type: 'linear', position: 'left', grid: { color: '#f0ebe1' } },
                y1: { type: 'linear', position: 'right', grid: { display: false }, ticks: { callback: v => Number(v).toFixed(2) + '%' } }
            }
        }
    });
}

// 4. 畫圖：S&P 500 高點回撤率 vs VIX 壓力測試
function drawDrawdownStressChart(spy, vix) {
    const canvas = document.getElementById('drawdown-stress-chart');
    if (!canvas || spy.length === 0) return;

    const labels = spy.map(d => d.date.substring(5));

    let maxPrice = 0;
    const drawdowns = spy.map(d => {
        if (d.close > maxPrice) maxPrice = d.close;
        return ((d.close - maxPrice) / maxPrice * 100).toFixed(2);
    });

    const vixData = spy.map(s => {
        const match = vix.find(v => v.date === s.date);
        return match ? match.close : null;
    });

    if (drawdownStressChartInstance) drawdownStressChartInstance.destroy();

    drawdownStressChartInstance = new Chart(canvas, {
        data: {
            labels: labels,
            datasets: [
                {
                    type: 'line',
                    label: 'S&P 500 回撤率 (%)',
                    data: drawdowns,
                    borderColor: '#3e7d5c',
                    backgroundColor: 'rgba(62, 125, 92, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    yAxisID: 'y',
                    pointRadius: 0
                },
                {
                    type: 'line',
                    label: 'VIX 恐慌指數',
                    data: vixData,
                    borderColor: '#f0a35a',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    yAxisID: 'y1',
                    pointRadius: 0,
                    spanGaps: true
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { display: true, position: 'top', labels: { boxWidth: 12, font: {size: 10} } } },
            scales: {
                x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } },
                y: { type: 'linear', position: 'left', grid: { color: '#f0ebe1' }, max: 1 },
                y1: { type: 'linear', position: 'right', grid: { display: false } }
            }
        }
    });
}

// 5. 畫圖：美國 GDP 規模 vs CPI 通膨趨勢
function drawMacroEconomicChart(gdpData, cpiData) {
    const canvas = document.getElementById('macro-economic-chart');
    if (!canvas) return;
    if (!gdpData.length) {
        if (macroChartInstance) macroChartInstance.destroy();
        canvas.hidden = true;
        let emptyState = canvas.parentElement.querySelector('.macro-empty-state');
        if (!emptyState) {
            emptyState = document.createElement('p');
            emptyState.className = 'macro-empty-state';
            emptyState.textContent = 'FMP 暫未提供 GDP 數據。';
            canvas.parentElement.appendChild(emptyState);
        }
        return;
    }
    canvas.hidden = false;
    canvas.parentElement.querySelector('.macro-empty-state')?.remove();

    // 🌟 終極解法：不要用 reverse()，直接用 sort() 強制按日期「由舊到新」排序
    const gdp = [...gdpData].sort((a, b) => new Date(a.date) - new Date(b.date));
    const cpi = [...cpiData].sort((a, b) => new Date(a.date) - new Date(b.date));

    if (macroChartInstance) macroChartInstance.destroy();

    macroChartInstance = new Chart(canvas, {
        data: {
            labels: gdp.map(d => d.date.substring(0, 7)),
            datasets: [
                {
                    type: 'line',
                    label: 'CPI 指數',
                    data: gdp.map(g => {
                        // 確保 CPI 能對齊 GDP 的年月
                        const match = cpi.filter(c => c.date <= g.date).at(-1);
                        return match ? match.value : null;
                    }),
                    borderColor: '#b0532f',
                    backgroundColor: '#b0532f',
                    yAxisID: 'y1',
                    spanGaps: true,
                    borderWidth: 2,
                    pointRadius: 3
                },
                {
                    type: 'bar',
                    label: 'GDP（十億美元）',
                    data: gdp.map(d => d.value),
                    backgroundColor: 'rgba(62, 125, 92, 0.6)',
                    yAxisID: 'y'
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                x: { grid: { display: false } },
                // 🌟 順便加上 toFixed(1) 防呆，解決浮點數過長問題
                y: { position: 'left', ticks: { callback: v => Number(v).toLocaleString() } },
                y1: { position: 'right', grid: { display: false }, ticks: { callback: v => Number(v).toFixed(1) } }
            }
        }
    });
}
// 2. 渲染：前 20 大巨頭財報行事曆 (結構化解析升級版)
function renderEarningsCalendar(earningsList) {
    const tbody = document.getElementById('earnings-calendar-body');
    if (!tbody) return;

    if (!earningsList || earningsList.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:15px; color:#aaa;">未來 14 天內無美股頂級巨頭發布財報</td></tr>';
        return;
    }

    let html = '';
    earningsList.forEach(item => {
        let symbol = '--', date = '--', eps = '--', revenue = '--';

        // 🌟 防呆：如果後端傳來的是新的 JSON 物件結構
        if (typeof item === 'object' && item !== null) {
            symbol = item.symbol || '--';
            date = item.date || '--';
            eps = item.eps || '--';
            revenue = item.revenue || '--';
        }
        // 🌟 防呆：萬一是舊版快取的字串結構，優雅降級解析
        else if (typeof item === 'string') {
            try {
                const parts = item.split(': ');
                date = parts[0] || '--';
                const rest = parts[1] || "";
                const symMatch = rest.match(/^([A-Z]+)/);
                const epsMatch = rest.match(/預估EPS:\s*([^)]+)/);
                symbol = symMatch ? symMatch[1] : '--';
                eps = epsMatch ? epsMatch[1] : '--';
            } catch(e) {
                console.error("財報字串解析失敗", e);
            }
        }

        html += `
            <tr style="border-bottom: 1px solid #f0ebe1; transition: background 0.2s;" onmouseover="this.style.background='rgba(0,0,0,0.03)'" onmouseout="this.style.background='transparent'">
                <td style="padding: 8px; font-weight: bold; color: #3498db;">${symbol}</td>
                <td style="padding: 8px; color: #6e685c;">${date}</td>
                <td style="padding: 8px; text-align: right; color: #b0532f; font-weight: bold;">${eps}</td>
                <td style="padding: 8px; text-align: right; color: #3e7d5c; font-weight: bold;">${revenue}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

// 3. 渲染：科技七雄 (Mag 7) 盤後追蹤表
function renderMag7Performance(mag7Data) {
    const tbody = document.getElementById('mag7-performance-body');
    if (!tbody) return;

    if (!mag7Data || mag7Data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:15px; color:#b0532f;">⚠️ 歷史快取未含此數據，請重啟 app.py 讓系統重新回填資料。</td></tr>';
        return;
    }

    // 依據漲跌幅大小進行排序 (強者在最上面)
    const sortedData = [...mag7Data].sort((a, b) => Number(b.changePercentage ?? b.changesPercentage ?? 0) - Number(a.changePercentage ?? a.changesPercentage ?? 0));

    let html = '';
    sortedData.forEach(q => {
        const changePct = Number(q.changePercentage ?? q.changesPercentage);
        const color = changePct > 0 ? '#3e7d5c' : (changePct < 0 ? '#b0532f' : '#6e685c');
        const sign = changePct > 0 ? '+' : '';

        // 🚀 AI 級自動短評邏輯：根據漲跌幅給出機構感點評
        const comment = !Number.isFinite(changePct) ? '漲跌幅未提供' : changePct > 3 ? '單日漲幅較大' : changePct < -3 ? '單日跌幅較大' : '單日波動';

        html += `
            <tr style="border-bottom: 1px solid #f0ebe1; transition: background 0.2s;" onmouseover="this.style.background='rgba(0,0,0,0.03)'" onmouseout="this.style.background='transparent'">
                <td style="padding: 10px; font-weight: bold; color: #2b261c;">${q.symbol}</td>
                <td style="padding: 10px; color: #2b261c;">${Number.isFinite(Number(q.price)) ? '$' + Number(q.price).toFixed(2) : '—'}</td>
                <td style="padding: 10px; color: ${color}; font-weight: bold;">${Number.isFinite(changePct) ? sign + changePct.toFixed(2) + '%' : '—'}</td>
                <td style="padding: 10px; color: #6e685c; font-size: 12px; line-height: 1.5;">${comment}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

/* ==========================================================================
   📊 S&P 500 十一大板塊資金輪動圖 (Sector Performance)
   ========================================================================== */
function drawSectorPerformanceChart(sectorData) {
    const canvas = document.getElementById('sector-performance-chart');
    if (!canvas) return;

    // 補回：美股 11 大板塊中英文翻譯對照表
    const sectorTranslation = {
        "Technology": "Information Technology (科技)",
        "Information Technology": "Information Technology (科技)",
        "Financials": "Financials (金融)",
        "Healthcare": "Health Care (醫療保健)",
        "Health Care": "Health Care (醫療保健)",
        "Consumer Cyclical": "Consumer Discretionary (非必需消費)",
        "Consumer Discretionary": "Consumer Discretionary (非必需消費)",
        "Communication Services": "Communication Services (通訊服務)",
        "Industrials": "Industrials (工業)",
        "Consumer Defensive": "Consumer Staples (必需消費)",
        "Consumer Staples": "Consumer Staples (必需消費)",
        "Energy": "Energy (能源)",
        "Real Estate": "Real Estate (房地產)",
        "Utilities": "Utilities (公用事業)",
        "Basic Materials": "Materials (原材料)",
        "Materials": "Materials (原材料)"
    };

    const sortedData = [...sectorData].sort((a, b) => parseFloat(String(b[currentSectorTimeframe] || 0).replace('%','')) - parseFloat(String(a[currentSectorTimeframe] || 0).replace('%','')));

    const labels = sortedData.map(s => sectorTranslation[s.sector] || s.sector);
    const values = sortedData.map(s => parseFloat(String(s[currentSectorTimeframe] || 0).replace('%','')));

    // 設定漲跌顏色
    const bgColors = values.map(v => v >= 0 ? 'rgba(87, 166, 132, 0.9)' : 'rgba(232, 138, 48, 0.9)');

    if (sectorChartInstance) sectorChartInstance.destroy();

    sectorChartInstance = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '漲跌幅 (%)',
                data: values,
                backgroundColor: bgColors,
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: function(context) { return (context.parsed.x > 0 ? '+' : '') + context.parsed.x.toFixed(2) + '%'; } } }
            }
        }
    });
}

/* ==========================================================================
   🔘 資金輪動圖表：時間維度切換邏輯 (1D / 1W / 1M / YTD)
   ========================================================================== */
function updateSectorTimeframe(timeframe) {
    currentSectorTimeframe = timeframe;

    // Use a class so the dark theme remains consistent after switching periods.
    const buttons = document.querySelectorAll('#dd-sentiment-content .sector-btn');
    buttons.forEach(btn => {
        btn.classList.toggle('is-active', btn.innerText === timeframe);
    });

    // 2. 觸發圖表重新繪製
    if (globalSectorData.length > 0) {
        drawSectorPerformanceChart(globalSectorData);
    }
}

/* ==========================================================================
   🇹🇼 台股情緒雷達雙核渲染模組 (Taiwan Stock Sentiment Dashboard)
   ========================================================================== */


// 1. 主控台：打撈並渲染台股 15 天情緒數據
async function loadTWSentimentMatrixData() {
    const tableBody = document.getElementById('tw-sentiment-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="6" style="padding: 30px; text-align: center; color: #6e685c;"><i class="fas fa-spinner fa-spin"></i> 正在撈取台股數據...</td></tr>';

    try {
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/tw_sentiment_history` : '/api/tw_sentiment_history';

        // 🌟 修改這裡：套用方案一 (加入 method 與 headers)
        const response = await fetch(targetUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`伺服器回應異常，狀態碼: ${response.status}`);
        }

        const data = await response.json();

        if (data && data.length > 0) {
            const latestData = data[0];
            let rawData = {};
            try { rawData = JSON.parse(latestData.raw_data_json || "{}"); } catch(e) {}

            if(document.getElementById('tw-daily-report-date')) document.getElementById('tw-daily-report-date').innerText = latestData.date_str || '--';

            const closePrice = rawData['真實收盤價'] ? parseFloat(rawData['真實收盤價']).toFixed(2) : '--';
            if(document.getElementById('tw-daily-taiex-close')) document.getElementById('tw-daily-taiex-close').innerText = closePrice;

            const changePctStr = latestData.market_change_pct || '--';
            const changeEl = document.getElementById('tw-daily-taiex-change');
            if(changeEl) {
                changeEl.innerText = (changePctStr && !changePctStr.includes('-') && changePctStr !== '--' ? '+' : '') + changePctStr;
                changeEl.style.color = changePctStr.includes('-') ? '#b0532f' : '#3e7d5c';
            }

            if(document.getElementById('tw-foreign-oi')) {
                // 優先從 rawData 讀取我們在後端封裝好的「外資未平倉」欄位
                const foreignOiStr = rawData['外資未平倉'] || '--';
                document.getElementById('tw-foreign-oi').innerText = `外資期貨淨未平倉: ${foreignOiStr}`;
            }

            // ==========================================
            // 🚀 核心升級對接：將後端新算出的台股量化指標填入 HTML (支援副標題)
            // ==========================================

            // 1. 溫斯坦階段與均線
            if(document.getElementById('tw-ma')) {
                // 後端傳來的格式: "20MA: 22100, 150MA: 21800 (第二階段 (主升段))"
                const maStr = rawData['長短期均線'] || '--';
                let mainText = "--";
                let subText = maStr;

                if(maStr.includes('(')) {
                    const parts = maStr.split(' (');
                    subText = parts[0]; // "20MA: 22100, 150MA: 21800"
                    // 拔出溫斯坦階段，並把最後多餘的 ')' 拿掉
                    mainText = parts.slice(1).join(' (').replace(/\)$/, '');
                }

                const maEl = document.getElementById('tw-ma');
                maEl.innerText = mainText;
                // 若跌破半年線或進入第四階段，給予紅色警戒
                maEl.style.color = mainText.includes('四') || mainText.includes('跌') ? '#b0532f' : '#2b261c';

                const subEl = document.getElementById('tw-ma-sub');
                if (subEl) subEl.innerHTML = `↳ 均線: <span style="color: #888">${subText}</span>`;
            }

            // 2. 散戶小台多空比
            if(document.getElementById('tw-retail-ratio')) {
                const ratio = '未提供';
                const ratioEl = document.getElementById('tw-retail-ratio');
                ratioEl.innerText = ratio;

                // 判斷散戶是否做多 (正數危險，負數安全)
                const isDanger = false;
                ratioEl.style.color = '#9ba6b4';

                const subEl = document.getElementById('tw-retail-sub');
                if (subEl && ratio !== '--') {
                    subEl.textContent = '目前沒有可驗證的持倉資料';
                }
            }

            // 3. 融資維持率與斷頭警戒
            if(document.getElementById('tw-margin-ratio')) {
                // 後端傳來的格式: "152.0% (健康水準)"
                const mainText = rawData['上市融資餘額'] || '資料未提供';
                const subText = '證交所公開資料，非維持率';

                const marginEl = document.getElementById('tw-margin-ratio');
                marginEl.innerText = mainText;

                const isWarning = false;
                marginEl.style.color = '#e88a30';

                const subEl = document.getElementById('tw-margin-sub');
                if (subEl) {
                    subEl.innerHTML = `↳ 狀態: <span style="color: ${isWarning ? '#b0532f' : '#888'}; font-weight: ${isWarning ? 'bold' : 'normal'}">${subText}</span>`;
                }
            }

            // 4. 真實波動率 (HV20)
            if(document.getElementById('tw-hv20')) {
                const hv20 = rawData['真實波動率(HV20)'] || '--';
                document.getElementById('tw-hv20').innerText = hv20;

                const subEl = document.getElementById('tw-hv20-sub');
                if (subEl && hv20 !== '--') {
                    const val = parseFloat(hv20);
                    let status = "平穩區間";
                    let color = "#888";
                    if (val > 25) { status = "極端高波 (強迫降碼)"; color = "#b0532f"; }
                    else if (val > 20) { status = "波動擴張"; color = "#e67e22"; }
                    subEl.innerHTML = `↳ 狀態: <span style="color: ${color}; font-weight:bold;">${status}</span>`;
                }
            }
            // ==========================================

            const holdLevel = Number.isFinite(Number(rawData['建議持股水位'])) ? Number(rawData['建議持股水位']) : 0;
            const twProgressText = document.getElementById('tw-exposure-text');
            const twProgressBar = document.getElementById('tw-exposure-progress-bar');
            if(twProgressText && twProgressBar) {
                twProgressText.innerText = `${holdLevel}%`;
                twProgressBar.style.width = `${holdLevel}%`;
            }

            // ✨ 1. 更新台股 CIO 實戰點評
            const cioCard = document.getElementById('tw-cio-trading-desk-card');
            const cioContent = document.getElementById('tw-cio-trading-desk-content');
            if (cioCard && cioContent && rawData['CIO實戰點評']) {
                cioContent.innerHTML = rawData['CIO實戰點評'];
                cioCard.style.display = 'block';
            }

            // ✨ 2. 更新新聞、散戶溫度與熱門個股卡片
            const newsFocusContainer = document.getElementById('tw-daily-news-focus-content');
            if (newsFocusContainer) {
                let newsHtml = '';
                if (rawData['AI新聞點評']) newsHtml += `<div style="margin-bottom: 15px;"><strong style="color:#b0532f;">🗞️ 財經新聞焦點：</strong><br>${rawData['AI新聞點評']}</div>`;
                if (rawData['AI散戶溫度']) newsHtml += `<div style="margin-bottom: 15px;"><strong style="color:#3e7d5c;">🔥 散戶討論區溫度：</strong><br>${rawData['AI散戶溫度']}</div>`;
                if (rawData['AI熱門個股']) newsHtml += `<div style="margin-bottom: 15px;"><strong style="color:#f39c12;">🎯 熱門個股點評：</strong><br>${rawData['AI熱門個股']}</div>`;

                newsFocusContainer.innerHTML = newsHtml || "今日尚無相關動態。";
            }

            drawTWSentimentGauge(latestData.sentiment_score || 50, latestData.sentiment_label || '未知');
            drawTWMixedChart(data);
            renderTWSentimentTable(data);
        } else {
            tableBody.innerHTML = '<tr><td colspan="6" style="padding: 30px; text-align: center; color: #b0532f;">尚未建立台股數據。</td></tr>';
        }
        loadTWAdvancedLiquidityData();
    } catch (error) {
        console.error("TW Sentiment Data Error:", error);
    }
}
/* ==========================================================================
   🇹🇼 台股進階籌碼與總經渲染模組
   ========================================================================== */
let twLiquidityChartInstance = null;
let twDrawdownChartInstance = null;
let twMacroChartInstance = null;
let twInstChartInstance = null;
let twDayTradeChartInstance = null;


// 打撈台股進階數據
async function loadTWAdvancedLiquidityData() {
    try {
        // 🌟 核心修正：採用動態路徑寫法
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/tw_advanced_liquidity` : '/api/tw_advanced_liquidity';

        const response = await fetch(targetUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`伺服器回應異常，狀態碼: ${response.status}`);
        }

        const data = await response.json();

        // 依序渲染圖表
        if (data.twii_history && data.futures_open_int) drawTWLiquidityChart(data.twii_history, data.futures_open_int);
        if (data.twii_history && data.margin_balance) drawTWDrawdownChart(data.twii_history, data.margin_balance);
        if (data.macro_gdp && data.macro_export) drawTWMacroChart(data.macro_gdp, data.macro_export);

        // 觸發權值股表格渲染
        if (typeof loadTWHeavyweights === 'function') loadTWHeavyweights();

        if (data.twii_history && data.institutional_total) drawTWInstitutionalChart(data.twii_history, data.institutional_total);
        if (data.twii_history && data.day_trade_total) drawTWDayTradeChart(data.twii_history, data.day_trade_total);

    } catch (error) {
        console.error("TW Advanced Liquidity Data Error:", error);
    }
}
// 1. 畫圖：加權指數 vs 外資期貨淨未平倉
function drawTWLiquidityChart(twii, futures) {
    const canvas = document.getElementById('tw-liquidity-volume-chart');
    if (!canvas || twii.length === 0) return;

    const labels = twii.map(d => d.date);
    const closeData = twii.map(d => d.close);
    const oiData = labels.map(date => {
        const f = futures.find(x => x.date === date);
        return f ? f.net_oi : null;
    });

    if (twLiquidityChartInstance) twLiquidityChartInstance.destroy();

    twLiquidityChartInstance = new Chart(canvas, {
        data: {
            labels: labels,
            datasets: [
                { type: 'line', label: '加權指數', data: closeData, borderColor: '#3498db', yAxisID: 'y', pointRadius: 0 },
                { type: 'bar', label: '外資淨未平倉 (口)', data: oiData, backgroundColor: 'rgba(231, 76, 60, 0.6)', yAxisID: 'y1' }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                y: { position: 'left', ticks: { color: '#3498db' } },
                y1: { position: 'right', grid: { display: false }, ticks: { color: '#e74c3c' } }
            }
        }
    });
}

// 2. 畫圖：台股高點回撤率 vs 融資餘額
function drawTWDrawdownChart(twii, margin) {
    const canvas = document.getElementById('tw-drawdown-stress-chart');
    if (!canvas || twii.length === 0) return;

    const labels = twii.map(d => d.date);
    let maxSoFar = 0;

    // 計算回撤率
    const drawdownData = twii.map(d => {
        if (d.close > maxSoFar) maxSoFar = d.close;
        return maxSoFar > 0 ? ((d.close - maxSoFar) / maxSoFar) * 100 : 0;
    });

    // 將融資餘額轉換為「億」為單位
    const marginData = labels.map(date => {
        const m = margin.find(x => x.date === date);
        return m ? (m.TodayBalance / 100000000).toFixed(2) : null;
    });

    if (twDrawdownChartInstance) twDrawdownChartInstance.destroy();

    twDrawdownChartInstance = new Chart(canvas, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { label: '回撤率 (%)', data: drawdownData, borderColor: '#b0532f', backgroundColor: 'rgba(176, 83, 47, 0.1)', fill: true, yAxisID: 'y' },
                { label: '融資餘額 (億)', data: marginData, borderColor: '#f39c12', yAxisID: 'y1', pointRadius: 0 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                y: { position: 'left', ticks: { callback: v => v + '%' } },
                y1: { position: 'right', grid: { display: false } }
            }
        }
    });
}

// 3. 畫圖：台灣 GDP 成長率 vs 出口數據
function drawTWMacroChart(gdp, exp) {
    const canvas = document.getElementById('tw-macro-economic-chart');
    if (!canvas || exp.length === 0) return;

    const labels = exp.map(d => d.date);
    const expData = exp.map(d => d.value);

    // 將季度的 GDP 映射到對應的月份 (視覺化對齊)
    const gdpData = labels.map(date => {
        const year = date.substring(0, 4);
        const month = date.substring(5, 7);
        let q = '';
        if (['01', '02', '03'].includes(month)) q = 'Q1';
        else if (['04', '05', '06'].includes(month)) q = 'Q2';
        else if (['07', '08', '09'].includes(month)) q = 'Q3';
        else if (['10', '11', '12'].includes(month)) q = 'Q4';

        const g = gdp.find(x => x.date === `${year}-${q}`);
        return g ? g.value : null;
    });

    if (twMacroChartInstance) twMacroChartInstance.destroy();

    twMacroChartInstance = new Chart(canvas, {
        data: {
            labels: labels,
            datasets: [
                { type: 'line', label: 'GDP (YoY %)', data: gdpData, borderColor: '#b0532f', yAxisID: 'y1', spanGaps: true },
                { type: 'bar', label: '出口 (億美元)', data: expData, backgroundColor: 'rgba(62, 125, 92, 0.6)', yAxisID: 'y' }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
                y: { position: 'left' },
                // 🌟 修正點：加上 Number(v).toFixed(1) 強制進位，解決浮點數過長問題
                y1: { position: 'right', grid: { display: false }, ticks: { callback: v => Number(v).toFixed(1) + '%' } }
            }
        }
    });
}

// 4. 渲染：前 10 大權值股表格
function renderTWHeavyweights(smartMoney) {
    const tbody = document.getElementById('tw-heavyweights-body');
    if (!tbody) return;

    if (!smartMoney || smartMoney.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 15px;">暫無籌碼數據</td></tr>';
        return;
    }

    let html = '';
    smartMoney.forEach(item => {
        const changePct = item.change_pct || 0;
        const color = changePct > 0 ? '#3e7d5c' : (changePct < 0 ? '#b0532f' : '#6e685c');
        const sign = changePct > 0 ? '+' : '';

        const buyVolume = item.foreign_buy ? (item.foreign_buy / 1000).toFixed(0) : 0;
        const buyColor = buyVolume > 0 ? '#3e7d5c' : (buyVolume < 0 ? '#b0532f' : '#6e685c');
        const buySign = buyVolume > 0 ? '+' : '';

        html += `
            <tr style="border-bottom: 1px solid #f0ebe1; transition: background 0.2s;" onmouseover="this.style.background='rgba(0,0,0,0.03)'" onmouseout="this.style.background='transparent'">
                <td style="padding: 10px; font-weight: bold; color: #2b261c;">
                    ${item.symbol} <span style="color: #888; font-size: 12px; margin-left: 4px;">${item.companyName || ''}</span>
                </td>
                <td style="padding: 10px; color: #2b261c;">${item.price.toFixed(1)}</td>
                <td style="padding: 10px; color: ${color}; font-weight: bold;">${sign}${changePct}%</td>
                <td style="padding: 10px; color: ${buyColor}; font-weight: bold;">${buySign}${Number(buyVolume).toLocaleString()}</td>
            </tr>
        `;
    });
    // 順便確認你的 HTML <thead> 裡的欄位數是否對應，如果原本是 4 個 <th> 就不用動
    tbody.innerHTML = html;
}

// 2. 畫圖：台股專屬半圓形儀表板 (ECharts)
function drawTWSentimentGauge(score, labelText) {
    const dom = document.getElementById('tw-sentiment-gauge-chart');
    if (!dom) return;
    if (twSentimentGaugeInstance) twSentimentGaugeInstance.dispose();
    twSentimentGaugeInstance = null;
    dom.textContent = Number.isFinite(Number(score)) ? `情緒分數 ${Number(score).toFixed(0)} / 100` : '情緒分數未提供';
}

// 3. 畫圖：台股專屬雙軸情緒折線圖 (Chart.js)

function drawTWMixedChart(dataArray) {
    const canvas = document.getElementById('tw-sentiment-mixed-chart');
    if (!canvas) return;
    const reversedData = [...dataArray].reverse();
    if (twMixedChartInstance) twMixedChartInstance.destroy();

    twMixedChartInstance = new Chart(canvas, {
        data: {
            labels: reversedData.map(item => item.date_str.substring(5)),
            datasets: [
                { type: 'line', label: '情緒分數', data: reversedData.map(item => item.sentiment_score), borderColor: '#f0a35a', yAxisID: 'y' },
                { type: 'bar', label: '漲跌幅 (%)', data: reversedData.map(item => parseFloat(item.market_change_pct)), backgroundColor: 'rgba(87, 166, 132, 0.7)', yAxisID: 'y1' }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { position: 'left', min: 0, max: 100 }, y1: { position: 'right' } } }
    });
}
// 4. 渲染：台股 15 天歷史情緒表格
function renderTWSentimentTable(dataArray) {
    const tbody = document.getElementById('tw-sentiment-table-body');
    if (!tbody) return;
    let html = '';

    dataArray.forEach(item => {
        const changeStr = item.market_change_pct || '--';
        const changeColor = changeStr.includes('-') ? '#b0532f' : '#3e7d5c';
        const dateStr = item.date_str ? item.date_str.substring(5) : '--';

        let rawObj = {};
        try { rawObj = JSON.parse(item.raw_data_json || "{}"); } catch(e) {}

        html += `
            <tr style="border-bottom: 1px solid #f0ebe1; transition: background 0.2s;" onmouseover="this.style.background='rgba(0,0,0,0.03)'" onmouseout="this.style.background='transparent'">
                <td style="padding: 12px; font-weight: bold;">${dateStr}</td>
                <td style="padding: 12px; font-weight: bold; color: ${changeColor};">${changeStr}</td>
                <td style="padding: 12px; font-size: 12px; color: #6e685c; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: help;" title="${item.derivative_status || '--'}">
                    ${item.derivative_status || '--'}
                </td>
                
                <!-- 🌟 修正：加入 max-width 防跑版，並套用 title 懸浮 -->
                <td style="padding: 12px; font-size: 12px; color: #6e685c; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: help;" title="${item.institutional_status || '--'}">
                    ${item.institutional_status || '--'}
                </td>
                <td style="padding: 12px; font-weight: bold;">${item.sentiment_score || '--'} <span style="font-size:11px; color:#888;">(${item.sentiment_label || '--'})</span></td>
                
                <!-- ✨ 懸浮資訊框結構 (與美股共用 sentiment-hover-cell class) -->
                <td class="sentiment-hover-cell" style="padding: 12px; text-align: left;">
                    <span style="border-bottom: 1px dashed #c2a26d; cursor: help; color: #3498db; font-weight: bold;">${item.headline || '--'}</span>
                    <div class="custom-tooltip-card">
                        <div style="color: #3498db; font-weight: bold; margin-bottom: 8px; font-size: 14.5px;">🤖 價值投資長 推演</div>
                        <div style="color: #eee; margin-bottom: 15px; text-align: justify;">${item.detailed_analysis || '--'}</div>
                        
                        <!-- 🚀 核心升級：新增歷史量化指紋 -->
                        <div style="color: #e74c3c; font-weight: bold; margin-bottom: 8px; font-size: 14.5px; border-top: 1px dashed #555; padding-top: 10px;">📈 量化與籌碼特徵</div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 12px; background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">
                            <div><span style="color:#aaa; font-size:11px;">上市融資餘額:</span><br><b style="color:#ddd;">${rawObj['上市融資餘額'] || '未提供'}</b></div>
                            <div><span style="color:#aaa; font-size:11px;">小台散戶部位:</span><br><b style="color:#ddd;">未提供</b></div>
                            <div><span style="color:#aaa; font-size:11px;">真實波動(HV20):</span><br><b style="color:#ddd;">${rawObj['真實波動率(HV20)'] || '--'}</b></div>
                            <div><span style="color:#aaa; font-size:11px;">外資未平倉:</span><br><b style="color:#ddd;">${rawObj['外資未平倉'] || '--'}</b></div>
                        </div>
                        
                        <div style="color: #f39c12; font-weight: bold; margin-bottom: 8px; font-size: 14.5px; border-top: 1px dashed #555; padding-top: 10px;">📰 重點動態與點評</div>
                        <div style="color: #ccc; font-size: 12px; margin-bottom: 6px;"><b>新聞焦點：</b>${rawObj['AI新聞點評'] || '無新聞數據'}</div>
                        <div style="color: #ccc; font-size: 12px; margin-bottom: 6px;"><b>散戶溫度：</b>${rawObj['AI散戶溫度'] || '無散戶溫度數據'}</div>
                        <div style="color: #ccc; font-size: 12px; margin-bottom: 6px;"><b>熱門個股：</b>${rawObj['AI熱門個股'] || ''}</div>
                        <div style="color: #f0b90b; font-size: 12px; margin-top: 8px; border-top: 1px dashed #444; padding-top: 6px;"><b>實戰推演：</b><br>${rawObj['CIO實戰點評'] || ''}</div>
                    </div>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

// ✨ 畫圖：加權指數 vs 三大法人現貨買賣超
function drawTWInstitutionalChart(twii, instData) {
    const canvas = document.getElementById('tw-institutional-chart');
    if (!canvas || twii.length === 0) return;

    const labels = twii.map(d => d.date);
    const closeData = twii.map(d => d.close);

    // 萃取三大法人數據並轉換為「億」為單位
    const foreignData = labels.map(date => {
        const match = instData.find(x => x.date === date && x.name.includes('外資'));
        return match ? (match.difference / 100000000).toFixed(2) : 0;
    });

    const trustData = labels.map(date => {
        const match = instData.find(x => x.date === date && x.name.includes('投信'));
        return match ? (match.difference / 100000000).toFixed(2) : 0;
    });

    const dealerData = labels.map(date => {
        const match = instData.find(x => x.date === date && x.name.includes('自營商'));
        return match ? (match.difference / 100000000).toFixed(2) : 0;
    });

    if (twInstChartInstance) twInstChartInstance.destroy();

    twInstChartInstance = new Chart(canvas, {
        data: {
            labels: labels,
            datasets: [
                { type: 'line', label: '加權指數', data: closeData, borderColor: '#2c3e50', yAxisID: 'y', pointRadius: 0, tension: 0.2 },
                { type: 'bar', label: '外資 (億)', data: foreignData, backgroundColor: 'rgba(52, 152, 219, 0.7)', yAxisID: 'y1' },
                { type: 'bar', label: '投信 (億)', data: trustData, backgroundColor: 'rgba(231, 76, 60, 0.7)', yAxisID: 'y1' },
                { type: 'bar', label: '自營商 (億)', data: dealerData, backgroundColor: 'rgba(241, 196, 15, 0.7)', yAxisID: 'y1' }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                x: { stacked: true, grid: { display: false }, ticks: { maxTicksLimit: 10 } },
                y: { position: 'left', ticks: { color: '#2c3e50' } },
                y1: { position: 'right', stacked: true, grid: { display: false } }
            }
        }
    });
}

// ✨ 畫圖：大盤成交量 vs 當沖佔比 (%)
function drawTWDayTradeChart(twii, dtData) {
    const canvas = document.getElementById('tw-day-trade-chart');
    if (!canvas || twii.length === 0) return;

    const labels = twii.map(d => d.date);

    // 大盤成交量 (億)
    const volumeData = twii.map(d => {
        const vol = d.Trading_Volume || d.Trading_turnover || 0;
        return (vol / 100000000).toFixed(2);
    });

    // 計算當沖比例 (當沖買進金額 / 大盤成交總額)
    const dtRatioData = labels.map(date => {
        const dtMatch = dtData.find(x => x.date === date);
        const twiiMatch = twii.find(x => x.date === date);
        if (dtMatch && twiiMatch) {
            const dtBuy = dtMatch.BuyAmout || 0;
            const totalVol = twiiMatch.Trading_Volume || twiiMatch.Trading_turnover || 1;
            return ((dtBuy / totalVol) * 100).toFixed(2);
        }
        return null;
    });

    if (twDayTradeChartInstance) twDayTradeChartInstance.destroy();

    twDayTradeChartInstance = new Chart(canvas, {
        data: {
            labels: labels,
            datasets: [
                { type: 'line', label: '當沖比例 (%)', data: dtRatioData, borderColor: '#e67e22', backgroundColor: '#e67e22', borderWidth: 2, yAxisID: 'y1', pointRadius: 0, spanGaps: true },
                { type: 'bar', label: '大盤成交量 (億)', data: volumeData, backgroundColor: 'rgba(189, 195, 199, 0.5)', yAxisID: 'y' }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } },
                y: { position: 'left', grid: { color: '#f0ebe1' } },
                y1: { position: 'right', grid: { display: false }, ticks: { callback: v => v + '%' } }
            }
        }
    });
}

// ==========================================
// 🇹🇼 抓取並渲染台股前 10 大權值股 (接接證交所 Open API)
// ==========================================
async function loadTWHeavyweights() {
    const tbody = document.getElementById('tw-heavyweights-body');
    if (!tbody) return;

    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px; color: #8a6d3f;"><i class="fas fa-spinner fa-spin"></i> 正在從證交所抓取最新資料...</td></tr>';

    try {
        const targetUrl = typeof baseUrl !== 'undefined' ? `${baseUrl}/api/tw_top10` : '/api/tw_top10';
        const response = await fetch(targetUrl);

        if (!response.ok) throw new Error(`伺服器回應狀態碼: ${response.status}`);
        const json = await response.json();

        if (json.status === 'success') {
            tbody.innerHTML = '';

            if (json.data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px; color: #888;">目前查無盤後資料 (請確認是否為交易日)</td></tr>';
                return;
            }

            // 🌟 核心新增：在表格最上方加入一個小巧的日期標籤列
            const dateRow = document.createElement('tr');
            dateRow.innerHTML = `
                <td colspan="4" style="text-align: right; font-size: 11px; color: #b0532f; padding: 6px 12px; background: #fdfbf7; border-bottom: 1px dashed #e8e3d8;">
                    <i class="fas fa-clock"></i> 籌碼結算基準日：<b>${json.date}</b>
                </td>
            `;
            tbody.appendChild(dateRow);

            // 接下來維持原本渲染股票的邏輯
            json.data.forEach(stock => {
                const changeColor = stock.change > 0 ? '#e74c3c' : (stock.change < 0 ? '#27ae60' : '#8a6d3f');
                const changeSign = stock.change > 0 ? '+' : '';
                const foreignColor = stock.foreign_buy > 0 ? '#e74c3c' : (stock.foreign_buy < 0 ? '#27ae60' : '#8a6d3f');
                const foreignSign = stock.foreign_buy > 0 ? '+' : '';

                const tr = document.createElement('tr');
                tr.style.borderBottom = '1px solid #e8e3d8';
                tr.innerHTML = `
                    <td style="padding: 12px 8px; color: #2b261c;"><strong>${stock.symbol}</strong> ${stock.name}</td>
                    <td style="padding: 12px 8px; color: #2b261c;">${stock.price > 0 ? stock.price.toFixed(1) : '-'}</td>
                    <td style="padding: 12px 8px; font-weight: bold; color: ${changeColor};">
                        ${changeSign}${stock.change}%
                    </td>
                    <td style="padding: 12px 8px; font-weight: bold; color: ${foreignColor};">
                        ${foreignSign}${stock.foreign_buy.toLocaleString()}
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (error) {
        console.error("載入權值股失敗:", error);
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding: 20px; color: #e74c3c;">官方資料連線失敗 (${error.message})</td></tr>`;
    }
}
