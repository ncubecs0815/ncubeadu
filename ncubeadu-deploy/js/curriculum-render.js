/* 커리큘럼 페이지 렌더링 로직 */

(function () {
    /* --- 강의 카드 렌더링 (Course 01) --- */
    function renderLectures() {
        const container = document.getElementById('lecture-list');
        if (!container || typeof LECTURES === 'undefined') return;

        container.innerHTML = LECTURES.map(function (lec, i) {
            return '<a href="' + lec.href + '" class="lecture-card fade-up" style="transition-delay:' + (i * 0.05) + 's">'
                + '<div class="lecture-number">' + lec.id + '</div>'
                + '<div style="flex:1">'
                + '<h4 class="lecture-title">' + lec.title + '</h4>'
                + '<p class="lecture-desc">' + lec.desc + '</p>'
                + '</div>'
                + '<span class="material-symbols-outlined lecture-arrow">arrow_forward</span>'
                + '</a>';
        }).join('');
    }

    /* --- 프리미엄 카드 렌더링 (Course 02) --- */
    function renderPremium() {
        const container = document.getElementById('premium-list');
        if (!container || typeof PREMIUM_COURSES === 'undefined') return;

        container.innerHTML = PREMIUM_COURSES.map(function (course, i) {
            var highlightClass = course.highlight ? ' highlight' : '';
            var badge = course.highlight
                ? '<div class="highlight-badge">High-End Premium</div>'
                : '';
            var subtitle = course.subtitle
                ? '<p class="text-slate-700 font-bold leading-relaxed mb-3">' + course.subtitle + '</p>'
                : '';

            var safeTitle = course.title.replace(/'/g, "\\'");
            return '<button onclick="showPremiumModal(\'' + safeTitle + '\')" class="premium-card' + highlightClass + ' fade-up" style="transition-delay:' + (i * 0.08) + 's">'
                + badge
                + '<div class="premium-card-header">'
                + '<span class="premium-tag ' + course.tagStyle + '">' + course.tag + '</span>'
                + '<span class="premium-number">' + course.id + '</span>'
                + '</div>'
                + '<h4 class="premium-card-title">' + course.title + '</h4>'
                + subtitle
                + '<p class="premium-card-desc">' + course.desc + '</p>'
                + '</button>';
        }).join('');
    }

    /* --- 스크롤 애니메이션 --- */
    function initScrollAnimations() {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.fade-up').forEach(function (el) {
            observer.observe(el);
        });
    }

    /* --- 모달 --- */
    window._premiumCourseClicked = '';

    window.showPremiumModal = function (courseTitle) {
        window._premiumCourseClicked = courseTitle || '심화 과정';
        var modal = document.getElementById('premiumModal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeModal = function () {
        var modal = document.getElementById('premiumModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    };

    /* --- 초기화 --- */
    function init() {
        renderLectures();
        renderPremium();
        /* 렌더링 후 약간의 딜레이를 두고 애니메이션 관찰 시작 */
        requestAnimationFrame(function () {
            initScrollAnimations();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
