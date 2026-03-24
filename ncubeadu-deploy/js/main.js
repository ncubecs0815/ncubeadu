/* NcubeAdu - Interactive Logic */

document.addEventListener('DOMContentLoaded', function () {
    initRevealOnScroll();
    initMobileMenu();
    initSmoothScroll();
    initFAB();
});

/* ── 스크롤 진입 애니메이션 ── */
function initRevealOnScroll() {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(function (el) {
        observer.observe(el);
    });
}

/* ── 모바일 메뉴 (슬라이드 다운) ── */
function initMobileMenu() {
    var btn    = document.getElementById('mobileToggle');
    var menu   = document.getElementById('mobileMenu');
    var icon   = document.getElementById('mobileToggleIcon');
    if (!btn || !menu) return;

    var isOpen = false;

    btn.addEventListener('click', function () {
        isOpen = !isOpen;
        menu.style.transform  = isOpen ? 'translateY(0)'    : 'translateY(-100%)';
        icon.textContent      = isOpen ? 'close'            : 'menu';
        btn.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
    });

    /* 메뉴 링크 클릭 시 자동 닫기 */
    menu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
            isOpen = false;
            menu.style.transform = 'translateY(-100%)';
            icon.textContent     = 'menu';
        });
    });

    /* 메뉴 외부 클릭 시 닫기 */
    document.addEventListener('click', function (e) {
        if (isOpen && !menu.contains(e.target) && !btn.contains(e.target)) {
            isOpen = false;
            menu.style.transform = 'translateY(-100%)';
            icon.textContent     = 'menu';
        }
    });
}

/* ── FAB 플로팅 버튼 ── */
function initFAB() {
    var fabToggle    = document.getElementById('fab-toggle');
    var floatingMenu = document.getElementById('floating-menu');
    var backToTop    = document.getElementById('back-to-top');
    if (!fabToggle) return;

    fabToggle.addEventListener('click', function () {
        if (floatingMenu.classList.contains('hidden')) {
            floatingMenu.classList.remove('hidden');
            setTimeout(function () {
                floatingMenu.classList.remove('translate-y-4', 'opacity-0');
            }, 10);
        } else {
            floatingMenu.classList.add('translate-y-4', 'opacity-0');
            setTimeout(function () {
                floatingMenu.classList.add('hidden');
            }, 300);
        }
    });

    window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
            backToTop.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            backToTop.classList.add('opacity-0', 'pointer-events-none');
        }
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ── 부드러운 앵커 스크롤 ── */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            var target = document.querySelector(href);
            if (target) {
                window.scrollTo({ top: target.offsetTop - 120, behavior: 'smooth' });
            }
        });
    });
}
