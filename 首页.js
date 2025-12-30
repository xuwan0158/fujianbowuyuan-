(function() {
            'use strict';
            
            /**
             * 初始化导航跳转功能
             */
            function initNavigation() {
                const navItems = document.querySelectorAll('.nav-item[data-target]');
                
                navItems.forEach(function(item) {
                    item.addEventListener('click', function(e) {
                        e.preventDefault();
                        
                        const targetId = this.getAttribute('data-target');
                        
                        // 移除所有导航项的active类
                        document.querySelectorAll('.nav-item').forEach(function(nav) {
                            nav.classList.remove('active');
                        });
                        
                        // 为当前点击的导航项添加active类
                        this.classList.add('active');
                        
                        // 执行滚动
                        scrollToTarget(targetId);
                    });
                });
            }
            
            /**
             * 平滑滚动到目标元素
             */
            function scrollToTarget(targetId) {
                let targetElement = null;
                
                // 根据targetId找到对应的目标元素
                if (targetId === 'top') {
                    // 滚动到页面顶部
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                    return;
                } else if (targetId === 'news-module') {
                    targetElement = document.getElementById('news-module');
                } else if (targetId === 'digital-gallery-module') {
                    targetElement = document.getElementById('digital-gallery-module');
                } else if (targetId === 'info-section') {
                    targetElement = document.getElementById('info-section');
                } else if (targetId === 'exhibition-module') {
                    targetElement = document.getElementById('exhibition-module');
                } else if (targetId === 'collection-module') {
                    targetElement = document.getElementById('collection-module');
                } else if (targetId === 'education-module') {
                    targetElement = document.getElementById('education-module');
                } else if (targetId === 'academic-module') {
                    targetElement = document.getElementById('academic-module');
                }
                
                if (targetElement) {
                    // 计算目标位置（考虑固定导航栏高度）
                    const offsetTop = targetElement.offsetTop - 100;
                    
                    // 平滑滚动
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
            
            // 导出函数
            window.NavScroll = {
                init: initNavigation
            };
        })();

        /* ============================================
           最新资讯"查看更多"功能
           功能：点击后展开/收起更多资讯内容
           ============================================ */
        (function() {
            'use strict';
            
            function initNewsMore() {
                const moreLink = document.getElementById('news-more-link');
                const moreContent = document.getElementById('news-more-content');
                
                if (!moreLink || !moreContent) return;
                
                let isExpanded = false;
                
                moreLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    if (isExpanded) {
                        // 收起
                        moreContent.classList.remove('show');
                        moreLink.textContent = '查看更多';
                        isExpanded = false;
                    } else {
                        // 展开
                        moreContent.classList.add('show');
                        moreLink.textContent = '收起';
                        isExpanded = true;
                    }
                });
            }
            
            // 导出函数
            window.NewsMore = {
                init: initNewsMore
            };
        })();

        /* ============================================
           回到顶部功能
           ============================================ */
        (function() {
            'use strict';
            
            function initBackToTop() {
                // 创建回到顶部按钮
                const backToTopBtn = document.createElement('button');
                backToTopBtn.className = 'back-to-top';
                backToTopBtn.innerHTML = '↑';
                backToTopBtn.setAttribute('aria-label', '回到顶部');
                document.body.appendChild(backToTopBtn);
                
                // 监听滚动事件
                window.addEventListener('scroll', function() {
                    if (window.scrollY > 300) {
                        backToTopBtn.classList.add('show');
                    } else {
                        backToTopBtn.classList.remove('show');
                    }
                }, { passive: true });
                
                // 点击按钮，平滑滚动到顶部
                backToTopBtn.addEventListener('click', function() {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                });
            }
            
            // 导出函数
            window.BackToTop = {
                init: initBackToTop
            };
        })();

        /* ============================================
           主入口：初始化所有功能
           ============================================ */
        (function() {
            'use strict';
            
            function init() {
                // 等待DOM加载完成
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', initModules);
                } else {
                    initModules();
                }
            }
            
            function initModules() {
                // 初始化导航跳转功能
                if (window.NavScroll && typeof window.NavScroll.init === 'function') {
                    window.NavScroll.init();
                }
                
                // 初始化最新资讯"查看更多"功能
                if (window.NewsMore && typeof window.NewsMore.init === 'function') {
                    window.NewsMore.init();
                }
                
                // 初始化回到顶部功能
                if (window.BackToTop && typeof window.BackToTop.init === 'function') {
                    window.BackToTop.init();
                }
            }
            
            // 执行初始化
            init();
        })();