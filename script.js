/**
 * 中国历史时间线网站 - JavaScript交互逻辑
 * 面向中小学生的历史学习网站
 */

(function() {
    'use strict';

    // ===== DOM 元素 =====
    const elements = {
        eraFilters: document.getElementById('eraFilters'),
        timelineContainer: document.getElementById('timelineContainer'),
        figuresGrid: document.getElementById('figuresGrid'),
        funFactsCarousel: document.getElementById('funFactsCarousel'),
        searchInput: document.getElementById('searchInput'),
        searchClear: document.getElementById('searchClear'),
        searchResultsToast: document.getElementById('searchResultsToast'),
        toastText: document.getElementById('toastText'),
        startJourney: document.getElementById('startJourney'),
        restartBtn: document.getElementById('restartBtn'),
        dynastyCount: document.getElementById('dynastyCount')
    };

    // 朝代图标映射
    const dynastyIcons = {
        xia: '🏛️',
        shang: '🐢',
        zhou: '🏺',
        eastern_zhou: '⚔️',
        qin: '🛡️',
        han: '🎎',
        three_kingdoms: '⚔️',
        jin: '🎋',
        sui: '⛵',
        tang: '🌸',
        song: '🏮',
        yuan: '🐎',
        ming: '🏯',
        qing: '🐉'
    };

    // ===== 初始化 =====
    function init() {
        // 更新统计数据
        updateStats();
        // 渲染时代筛选器
        renderEraFilters();
        // 渲染时间线
        renderTimeline();
        // 渲染历史人物
        renderFigures();
        // 渲染趣味知识
        renderFunFacts();
        // 绑定事件
        bindEvents();
        // 初始化滚动动画
        initScrollAnimations();
    }

    // ===== 更新统计数据 =====
    function updateStats() {
        const uniqueDynasties = new Set(chineseHistoryData.dynasties.map(d => d.name)).size;
        elements.dynastyCount.textContent = uniqueDynasties;
    }

    // ===== 渲染时代筛选器 =====
    function renderEraFilters() {
        const filtersHTML = `
            <button class="era-tag active" data-era="all">
                <span class="tag-icon">🌟</span>
                <span class="tag-text">全部</span>
            </button>
            ${chineseHistoryData.eras.map(era => `
                <button class="era-tag" data-era="${era.id}">
                    <span class="tag-icon">${era.icon}</span>
                    <span class="tag-text">${era.name}</span>
                </button>
            `).join('')}
        `;
        elements.eraFilters.innerHTML = filtersHTML;
    }

    // ===== 渲染时间线 =====
    function renderTimeline() {
        let timelineHTML = '';

        chineseHistoryData.eras.forEach(era => {
            const eraDynasties = chineseHistoryData.dynasties.filter(d => d.era === era.id);

            timelineHTML += `
                <section class="era-section" data-era="${era.id}">
                    <div class="era-header">
                        <span class="era-icon">${era.icon}</span>
                        <div class="era-info">
                            <h3>${era.name}</h3>
                            <p>${era.description}</p>
                        </div>
                        <span class="era-year">${era.startYear} — ${era.endYear}</span>
                    </div>
                    <div class="timeline">
                        ${eraDynasties.map(dynasty => renderDynastyCard(dynasty)).join('')}
                    </div>
                </section>
            `;
        });

        elements.timelineContainer.innerHTML = timelineHTML;

        // 为卡片绑定点击事件
        document.querySelectorAll('.dynasty-card').forEach(card => {
            card.addEventListener('click', toggleDynastyCard);
        });
    }

    // ===== 渲染朝代卡片 =====
    function renderDynastyCard(dynasty) {
        const icon = dynastyIcons[dynasty.id] || '📜';

        return `
            <article class="dynasty-card" data-dynasty="${dynasty.id}" data-name="${dynasty.name.toLowerCase()}">
                <div class="dynasty-card-header">
                    <div class="dynasty-icon">${icon}</div>
                    <div class="dynasty-title">
                        <h4>${dynasty.name}</h4>
                        <span class="dynasty-years">${dynasty.startYear} — ${dynasty.endYear}（${dynasty.duration}）</span>
                    </div>
                    <button class="dynasty-toggle" aria-label="展开详情">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="m6 9 6 6 6-6"/>
                        </svg>
                    </button>
                </div>
                <div class="dynasty-card-content">
                    <div class="dynasty-card-inner">
                        <div class="dynasty-meta">
                            <div class="meta-item">
                                <span class="meta-icon">🏛️</span>
                                <div>
                                    <div class="meta-label">都城</div>
                                    <div class="meta-value">${dynasty.capital}</div>
                                </div>
                            </div>
                            <div class="meta-item">
                                <span class="meta-icon">👑</span>
                                <div>
                                    <div class="meta-label">开国皇帝</div>
                                    <div class="meta-value">${dynasty.founder}</div>
                                </div>
                            </div>
                            <div class="meta-item">
                                <span class="meta-icon">⚔️</span>
                                <div>
                                    <div class="meta-label">末代皇帝</div>
                                    <div class="meta-value">${dynasty.lastRuler}</div>
                                </div>
                            </div>
                        </div>

                        <div class="events-section">
                            <h5 class="events-title">
                                <span>📜</span>
                                <span>重大历史事件</span>
                            </h5>
                            <ul class="events-list">
                                ${dynasty.majorEvents.map(event => `
                                    <li class="event-item">
                                        <span class="event-year">${event.year}</span>
                                        <span class="event-text">${event.event}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>

                        <div class="fun-fact">
                            <div class="fun-fact-header">
                                <span class="fun-fact-icon">💡</span>
                                <span class="fun-fact-title">你知道吗？</span>
                            </div>
                            <p class="fun-fact-text">${dynasty.funFact}</p>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }

    // ===== 渲染历史人物 =====
    function renderFigures() {
        const figuresHTML = chineseHistoryData.notableFigures.map(figure => `
            <div class="figure-card">
                <div class="figure-avatar">${figure.name.charAt(0)}</div>
                <h4 class="figure-name">${figure.name}</h4>
                <span class="figure-dynasty">${figure.dynasty}朝</span>
                <p class="figure-role">${figure.role}</p>
                <p class="figure-highlight">${figure.highlight}</p>
            </div>
        `).join('');

        elements.figuresGrid.innerHTML = figuresHTML;
    }

    // ===== 渲染趣味知识 =====
    function renderFunFacts() {
        const factsHTML = chineseHistoryData.funFacts.map(fact => `
            <div class="fun-fact-card">
                <p>${fact}</p>
            </div>
        `).join('');

        elements.funFactsCarousel.innerHTML = factsHTML;
    }

    // ===== 切换朝代卡片展开/收起 =====
    function toggleDynastyCard(e) {
        // 不触发toggle当点击toggle按钮时
        if (e.target.closest('.dynasty-toggle')) {
            const card = e.currentTarget;
            card.classList.toggle('expanded');
            return;
        }

        const card = e.currentTarget;
        card.classList.toggle('expanded');
    }

    // ===== 时代筛选 =====
    function filterByEra(eraId) {
        const eraSections = document.querySelectorAll('.era-section');
        const eraTags = document.querySelectorAll('.era-tag');

        // 更新标签状态
        eraTags.forEach(tag => {
            tag.classList.toggle('active', tag.dataset.era === eraId);
        });

        // 筛选显示/隐藏
        eraSections.forEach(section => {
            if (eraId === 'all' || section.dataset.era === eraId) {
                section.classList.remove('hidden');
                section.classList.add('visible');
            } else {
                section.classList.add('hidden');
                section.classList.remove('visible');
            }
        });

        // 平滑滚动到顶部
        if (eraId !== 'all') {
            const targetSection = document.querySelector(`.era-section[data-era="${eraId}"]`);
            if (targetSection) {
                const headerOffset = 200;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }

    // ===== 搜索功能 =====
    function handleSearch(query) {
        query = query.trim().toLowerCase();

        // 显示/隐藏清除按钮
        elements.searchClear.style.display = query ? 'flex' : 'none';

        // 清除之前的高亮
        document.querySelectorAll('.dynasty-card.highlight').forEach(card => {
            card.classList.remove('highlight');
        });

        if (!query) {
            hideToast();
            return;
        }

        // 搜索匹配项
        const cards = document.querySelectorAll('.dynasty-card');
        let matchCount = 0;
        let matchedCard = null;

        cards.forEach(card => {
            const name = card.dataset.name;
            const dynasty = chineseHistoryData.dynasties.find(d => d.name.toLowerCase() === name);

            // 检查是否匹配
            const nameMatch = name.includes(query);
            const eventMatch = dynasty && dynasty.majorEvents.some(e =>
                e.event.toLowerCase().includes(query) || e.year.includes(query)
            );
            const founderMatch = dynasty && dynasty.founder.toLowerCase().includes(query);
            const lastRulerMatch = dynasty && dynasty.lastRuler.toLowerCase().includes(query);

            if (nameMatch || eventMatch || founderMatch || lastRulerMatch) {
                card.classList.add('highlight');
                card.classList.add('expanded'); // 自动展开
                matchCount++;
                if (!matchedCard) matchedCard = card;
            } else {
                card.classList.remove('highlight');
                card.classList.remove('expanded');
            }
        });

        // 显示搜索结果提示
        if (matchCount > 0) {
            showToast(`找到 ${matchCount} 个相关结果`);
            // 滚动到第一个匹配项
            if (matchedCard) {
                matchedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        } else {
            showToast('没有找到相关结果，试试其他关键词吧~');
        }
    }

    // ===== Toast 提示 =====
    function showToast(message) {
        elements.toastText.textContent = message;
        elements.searchResultsToast.classList.add('show');

        clearTimeout(window.toastTimeout);
        window.toastTimeout = setTimeout(() => {
            hideToast();
        }, 3000);
    }

    function hideToast() {
        elements.searchResultsToast.classList.remove('show');
    }

    // ===== 滚动动画 =====
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.era-section').forEach(section => {
            observer.observe(section);
        });
    }

    // ===== 事件绑定 =====
    function bindEvents() {
        // 时代筛选
        elements.eraFilters.addEventListener('click', (e) => {
            const tag = e.target.closest('.era-tag');
            if (tag) {
                filterByEra(tag.dataset.era);
            }
        });

        // 搜索输入
        let searchTimeout;
        elements.searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                handleSearch(e.target.value);
            }, 300);
        });

        // 清除搜索
        elements.searchClear.addEventListener('click', () => {
            elements.searchInput.value = '';
            handleSearch('');
            elements.searchInput.focus();
        });

        // 开始探索按钮
        elements.startJourney.addEventListener('click', () => {
            const timelineContainer = document.getElementById('timelineContainer');
            timelineContainer.scrollIntoView({ behavior: 'smooth' });
        });

        // 重新开始按钮
        elements.restartBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
                filterByEra('all');
                elements.searchInput.value = '';
                handleSearch('');
                document.querySelectorAll('.dynasty-card').forEach(card => {
                    card.classList.remove('expanded', 'highlight');
                });
            }, 500);
        });

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            // 按 / 或 Ctrl+K 聚焦搜索框
            if (e.key === '/' || (e.ctrlKey && e.key === 'k')) {
                e.preventDefault();
                elements.searchInput.focus();
            }
            // 按 Escape 清除搜索
            if (e.key === 'Escape' && document.activeElement === elements.searchInput) {
                elements.searchInput.blur();
            }
        });
    }

    // ===== DOM 加载完成后初始化 =====
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
