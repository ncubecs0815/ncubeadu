/* 문의 폼 EmailJS 전송 로직 */

(function () {
    var SERVICE_ID  = 'service_4c1nbs7';
    var TEMPLATE_ID = 'template_s8xij6u';
    var PUBLIC_KEY  = 'q7b47N54vdh8Bmh6L';
    // ※ 보안: EmailJS 대시보드 > Security > Allowed Origins 에 배포 도메인 반드시 등록

    emailjs.init(PUBLIC_KEY);

    var form = document.getElementById('contact-form');
    if (!form) return;

    /* ── 연속 제출 방지 (30초 쿨다운) ── */
    var COOLDOWN_MS = 30000;
    var lastSubmit  = 0;

    /* ── 인라인 에러 표시 헬퍼 ── */
    function showFieldError(input) {
        var wrap = input.closest('.field-wrap');
        if (!wrap) return;
        input.classList.add('field-invalid');
        var msg = wrap.querySelector('.field-error');
        if (msg) msg.classList.add('show');
    }
    function clearFieldError(input) {
        var wrap = input.closest('.field-wrap');
        if (!wrap) return;
        input.classList.remove('field-invalid');
        var msg = wrap.querySelector('.field-error');
        if (msg) msg.classList.remove('show');
    }

    /* ── 입력 시 실시간으로 에러 해제 ── */
    form.querySelectorAll('[required]').forEach(function(input) {
        input.addEventListener('input',  function() { if (input.validity.valid || input.value.trim()) clearFieldError(input); });
        input.addEventListener('change', function() { if (input.validity.valid || input.value.trim()) clearFieldError(input); });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        /* 허니팟 체크: 봇이 hidden 필드를 채우면 조용히 차단 */
        var honey = form.querySelector('[name="_honey"]');
        if (honey && honey.value.trim() !== '') return;

        /* ── 필수 항목 유효성 검사 ── */
        var requiredInputs = form.querySelectorAll('[required]');
        var firstInvalid = null;
        requiredInputs.forEach(function(input) {
            var val = input.value.trim();
            var isInvalid = (val === '') || (input.type === 'email' && !input.validity.valid);
            if (isInvalid) {
                showFieldError(input);
                if (!firstInvalid) firstInvalid = input;
            } else {
                clearFieldError(input);
            }
        });
        if (firstInvalid) {
            firstInvalid.focus();
            return; /* 빈 필드 있으면 전송 차단 */
        }

        /* 쿨다운 체크 */
        var now = Date.now();
        if (now - lastSubmit < COOLDOWN_MS) {
            var remaining = Math.ceil((COOLDOWN_MS - (now - lastSubmit)) / 1000);
            alert(remaining + '초 후 다시 시도해주세요.');
            return;
        }

        var btn = document.getElementById('submit-btn');
        var originalHTML = btn.innerHTML;

        /* 폼 값 수집 */
        var nameVal    = form.querySelector('[name="name"]').value.trim();
        var phoneVal   = form.querySelector('[name="phone"]').value.trim();
        var emailVal   = form.querySelector('[name="email"]').value.trim();
        var courseVal  = form.querySelector('[name="course_type"]').value;
        var messageVal = form.querySelector('[name="message"]').value.trim();

        var params = {
            name:        nameVal,
            email:       emailVal,
            phone:       phoneVal,
            course_type: courseVal || '미선택',
            time:        new Date().toLocaleString('ko-KR'),
            message:     messageVal || '(내용 없음)'
        };

        /* 전송 중 상태 */
        btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:17px;">hourglass_top</span> 전송 중...';
        btn.disabled  = true;
        btn.classList.add('opacity-70');

        emailjs.send(SERVICE_ID, TEMPLATE_ID, params)
            .then(function () {
                lastSubmit = Date.now();
                btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:17px; font-variation-settings:\'FILL\' 1;">check_circle</span> 신청이 완료되었습니다!';
                btn.classList.remove('opacity-70');
                btn.style.background = '#10b981';
                form.reset();

                /* GA4 커스텀 이벤트: 문의 전송 완료 */
                if (typeof gtag === 'function') {
                    gtag('event', 'contact_submit', {
                        event_category: 'engagement',
                        event_label: courseVal || '미선택'
                    });
                }

                setTimeout(function () {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            })
            .catch(function () {
                /* 사용자에게는 간단한 메시지만, 오류 상세 정보는 외부 노출 없음 */
                btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:17px;">error</span> 전송 실패. 다시 시도해주세요.';
                btn.classList.remove('opacity-70');
                btn.style.background = '#ef4444';

                setTimeout(function () {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            });
    });
})();
