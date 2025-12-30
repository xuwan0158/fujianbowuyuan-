 if (typeof $ !== 'undefined') {
            const $form = $('#contactForm');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            function showError($input, message) {
                $input.addClass('error');
                const $errorMsg = $input.siblings('.error-message');
                if ($errorMsg.length === 0) {
                    $input.after('<span class="error-message">' + message + '</span>');
                } else {
                    $errorMsg.text(message).addClass('show');
                }
            }
            
            function clearError($input) {
                $input.removeClass('error');
                $input.siblings('.error-message').removeClass('show');
            }
            
            $('#name').on('blur', function() {
                const $input = $(this);
                if ($input.val().trim() === '') {
                    showError($input, '姓名不能为空');
                } else {
                    clearError($input);
                }
            });
            
            $('#email').on('blur', function() {
                const $input = $(this);
                const value = $input.val().trim();
                if (value === '') {
                    showError($input, '邮箱不能为空');
                } else if (!emailRegex.test(value)) {
                    showError($input, '请输入正确的邮箱格式');
                } else {
                    clearError($input);
                }
            });
            
            $('#message').on('blur', function() {
                const $input = $(this);
                if ($input.val().trim() === '') {
                    showError($input, '留言内容不能为空');
                } else {
                    clearError($input);
                }
            });
            
            $form.on('submit', function(e) {
                e.preventDefault();
                let isValid = true;
                const name = $('#name').val().trim();
                const email = $('#email').val().trim();
                const message = $('#message').val().trim();
                
                if (name === '') {
                    showError($('#name'), '姓名不能为空');
                    isValid = false;
                }
                if (email === '') {
                    showError($('#email'), '邮箱不能为空');
                    isValid = false;
                } else if (!emailRegex.test(email)) {
                    showError($('#email'), '请输入正确的邮箱格式');
                    isValid = false;
                }
                if (message === '') {
                    showError($('#message'), '留言内容不能为空');
                    isValid = false;
                }
                
                if (isValid) {
                    alert('提交成功！我们会尽快回复您。');
                    $form[0].reset();
                    $('.error-message').removeClass('show');
                    $('.error').removeClass('error');
                }
            });
        }
        
        const newsPages = document.querySelectorAll('.news-page');
        const paginationBtns = document.querySelectorAll('.pagination-btn[data-page]');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        let currentPage = 1;
        const totalPages = newsPages.length;
        
        function showPage(pageNum) {
            if (pageNum < 1 || pageNum > totalPages) return;
            currentPage = pageNum;
            
            newsPages.forEach(page => page.classList.remove('active'));
            document.querySelector(`.news-page[data-page="${currentPage}"]`).classList.add('active');
            
            paginationBtns.forEach(btn => {
                btn.classList.remove('active');
                if (parseInt(btn.dataset.page) === currentPage) btn.classList.add('active');
            });
            
            prevBtn.disabled = currentPage === 1;
            nextBtn.disabled = currentPage === totalPages;
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        paginationBtns.forEach(btn => {
            btn.addEventListener('click', () => showPage(parseInt(btn.dataset.page)));
        });
        
        prevBtn.addEventListener('click', () => showPage(currentPage - 1));
        nextBtn.addEventListener('click', () => showPage(currentPage + 1));
        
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