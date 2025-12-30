 if (typeof $ !== 'undefined') {
            const $slides = $('.carousel-slide');
            const $indicators = $('.indicator');
            const $prevBtn = $('.carousel-btn.prev');
            const $nextBtn = $('.carousel-btn.next');
            let currentIndex = 0;
            let autoPlayTimer = null;
            const slideCount = $slides.length;
            
            function showSlide(index) {
                if (index < 0) index = slideCount - 1;
                else if (index >= slideCount) index = 0;
                
                if (currentIndex === index) return;
                
                currentIndex = index;
                $slides.removeClass('active').eq(currentIndex).addClass('active');
                $indicators.removeClass('active').eq(currentIndex).addClass('active');
            }
            
            function nextSlide() {
                showSlide(currentIndex + 1);
            }
            
            function prevSlide() {
                showSlide(currentIndex - 1);
            }
            
            function startAutoPlay() {
                stopAutoPlay();
                autoPlayTimer = setInterval(nextSlide, 3000);
            }
            
            function stopAutoPlay() {
                if (autoPlayTimer) {
                    clearInterval(autoPlayTimer);
                    autoPlayTimer = null;
                }
            }
            
            $prevBtn.on('click', function() {
                prevSlide();
                startAutoPlay();
            });
            
            $nextBtn.on('click', function() {
                nextSlide();
                startAutoPlay();
            });
            
            $indicators.on('click', function() {
                const index = $(this).index();
                showSlide(index);
                startAutoPlay();
            });
            
            $('.carousel-container').on('mouseenter', stopAutoPlay).on('mouseleave', startAutoPlay);
            
            startAutoPlay();
        }
        
        function initBackToTop() {
            const backToTopBtn = document.createElement('button');
            backToTopBtn.className = 'back-to-top';
            backToTopBtn.innerHTML = '↑';
            document.body.appendChild(backToTopBtn);
            
            window.addEventListener('scroll', function() {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('show');
                } else {
                    backToTopBtn.classList.remove('show');
                }
            }, { passive: true });
            
            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initBackToTop);
        } else {
            initBackToTop();
        }