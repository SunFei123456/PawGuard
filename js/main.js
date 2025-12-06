document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // Trigger counter if it's a stat item
                if (entry.target.classList.contains('stat-item')) {
                    animateValue(entry.target.querySelector('h3'), 0, parseInt(entry.target.dataset.value), 2000);
                    observer.unobserve(entry.target); // Only run once for counters
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll, .stat-item').forEach(el => {
        observer.observe(el);
    });

    // 2. Number Counter Animation
    function animateValue(obj, start, end, duration) {
        if (!obj) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start) + '+';
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // 3. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // 4. Active Link Highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // 5. FAQ Accordion
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');

            // Close all other items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

});

// ============================================================
// 6. 视频模态框功能
// ============================================================

/**
 * 打开视频模态框
 * 显示模态框并可以播放视频
 */
function openVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.style.display = 'flex';
        // 禁止背景滚动
        document.body.style.overflow = 'hidden';
    }
}

/**
 * 关闭视频模态框
 * 隐藏模态框并暂停视频
 */
function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('modalVideo');
    if (modal) {
        modal.style.display = 'none';
        // 恢复背景滚动
        document.body.style.overflow = 'auto';
        // 暂停视频
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    }
}

// 点击模态框背景关闭
document.addEventListener('click', function (e) {
    const modal = document.getElementById('videoModal');
    if (e.target === modal) {
        closeVideoModal();
    }
});

// ESC键关闭模态框
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeVideoModal();
    }
});
