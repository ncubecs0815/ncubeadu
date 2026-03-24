/* NcubeAdu - Pricing & Contact (Final Sync) */

function renderPricing() {
  const container = document.getElementById('pricing-container');
  if (!container) return;
  container.innerHTML = `
  <section id="pricing" class="max-w-7xl mx-auto reveal px-6">
    <div class="text-center mb-20">
      <span class="text-xs font-black text-primary tracking-[0.3em] uppercase mb-4 block">Our Value</span>
      <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">투명한 가격 가이드</h2>
      <!-- Spacing Fixed: 위한 NcubeAdu -->
      <p class="text-slate-500 max-w-2xl mx-auto mt-8 leading-relaxed">진정한 비즈니스 혁신을 위한 NcubeAdu의 합리적인 제안입니다.</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Trial -->
      <div class="border border-slate-100 rounded-[2rem] p-10 flex flex-col items-center">
        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Trial</h3>
        <div class="text-4xl font-black text-slate-900 mb-8">Free</div>
        <a href="#contact" class="w-full py-4 border border-slate-200 text-slate-900 rounded-xl font-bold hover:bg-slate-50 transition-all text-center mb-8">신청하기</a>
        <ul class="space-y-3 text-left w-full text-xs font-medium text-slate-500">
          <li class="flex items-center gap-2"><span class="material-symbols-outlined text-rose-500 text-sm">done</span> 기초 체험 강의 1회</li>
          <li class="flex items-center gap-2"><span class="material-symbols-outlined text-rose-500 text-sm">done</span> 역량 진단 서비스</li>
        </ul>
      </div>
      
      <!-- Main -->
      <div class="border-2 border-primary rounded-[2rem] p-10 flex flex-col items-center shadow-xl shadow-rose-500/5 relative md:-translate-y-4">
        <div class="absolute -top-4 bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter">Recommended</div>
        <h3 class="text-xs font-bold text-primary uppercase tracking-widest mb-6">Expert</h3>
        <div class="text-3xl font-black text-slate-900 mb-8">상담 후 결정</div>
        <a href="#contact" class="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all text-center shadow-lg shadow-rose-200 mb-8">상담 예약</a>
        <ul class="space-y-3 text-left w-full text-xs font-medium text-slate-600">
          <li class="flex items-center gap-2"><span class="material-symbols-outlined text-primary text-sm">done</span> 12주 밀착 마스터 과정</li>
          <li class="flex items-center gap-2"><span class="material-symbols-outlined text-primary text-sm">done</span> 현무 밀착 피드백 제공</li>
        </ul>
      </div>
      
      <!-- Business -->
      <div class="border border-slate-100 rounded-[2rem] p-10 flex flex-col items-center">
        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Business</h3>
        <div class="text-3xl font-black text-slate-900 mb-8">협의</div>
        <a href="#contact" class="w-full py-4 border border-slate-200 text-slate-900 rounded-xl font-bold hover:bg-slate-50 transition-all text-center mb-8">문의하기</a>
        <ul class="space-y-3 text-left w-full text-xs font-medium text-slate-500">
          <li class="flex items-center gap-2"><span class="material-symbols-outlined text-slate-400 text-sm">done</span> 사내 맞춤형 컨설팅</li>
          <li class="flex items-center gap-2"><span class="material-symbols-outlined text-slate-400 text-sm">done</span> 기업 출강 큐레이션</li>
        </ul>
      </div>
    </div>
  </section>`;
}

function renderContact() {
  const container = document.getElementById('contact-container');
  if (!container) return;
  container.innerHTML = `
  <section id="contact" class="max-w-7xl mx-auto px-6 reveal">
    <div class="bg-white border border-slate-100 rounded-[3rem] p-12 md:p-20 shadow-2xl shadow-slate-200/40 flex flex-col lg:flex-row gap-20">
      
      <div class="flex-1">
        <div class="w-12 h-1 bg-primary mb-10"></div>
        <!-- Precisely set line-height to 1.7 to perfectly match the hero title spacing -->
        <h2 class="text-4xl md:text-5xl font-black text-slate-900 mb-10 whitespace-nowrap" style="line-height: 1.7 !important;">
          비즈니스 혁신의 시작,<br/>NcubeAdu가 답해드립니다.
        </h2>
        <p class="text-lg text-slate-500 mb-16 leading-relaxed">
          학습 과정 및 커리큘럼에 대해 궁금한 점을 남겨주시면<br/>
          빠른 시간 내에 연락드리겠습니다.
        </p>
        
        <div class="grid gap-10">
          <div class="flex items-center gap-5">
            <div class="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-primary">
              <span class="material-symbols-outlined">chat_bubble</span>
            </div>
            <div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Kakao Channel</p>
              <p class="text-lg font-bold text-slate-800">NcubeAdu Official</p>
            </div>
          </div>
          <div class="flex items-center gap-5">
            <div class="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-primary">
              <span class="material-symbols-outlined">alternate_email</span>
            </div>
            <div>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Direct Email</p>
              <p class="text-lg font-bold text-slate-800">bbabb2627@ncubeworld.com</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="flex-1 bg-slate-100/60 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <form id="index-contact-form" class="space-y-6">
          <input type="text" name="_honey" value="" autocomplete="off" tabindex="-1" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0;" aria-hidden="true" />
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" name="from_name" class="px-5 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-medium text-slate-900" placeholder="성함" required/>
            <input type="tel" name="phone" class="px-5 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-medium text-slate-900" placeholder="연락처" required/>
          </div>
          <input type="email" name="from_email" class="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-medium text-slate-900" placeholder="이메일 주소" required/>

          <div class="relative">
            <select name="course_type" class="custom-select w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-normal text-slate-400 cursor-pointer appearance-none text-sm h-[3.8rem]" onchange="this.style.color = this.value === '' ? '#94a3b8' : '#1e293b'">
              <option value="">선택하기</option>
              <option value="초급 과정">초급 과정</option>
              <option value="심화 과정">심화 과정</option>
              <option value="단체/기업 교육">단체/기업 교육</option>
              <option value="협업 제안">협업 제안</option>
              <option value="강사 교육 수강">강사 교육 수강</option>
              <option value="기타 문의">기타 문의</option>
            </select>
          </div>

          <button type="submit" id="index-submit-btn" class="w-full py-5 bg-primary text-white font-black text-lg rounded-xl hover:bg-primary-dark transition-all transform active:scale-[0.98] shadow-lg shadow-rose-200/50">
            상담 신청서 전송
          </button>
        </form>
      </div>
    </div>
  </section>`;

  if (typeof initRevealOnScroll === 'function') initRevealOnScroll();
}

/* EmailJS 초기화 및 index 페이지 폼 전송 */
function initIndexContactForm() {
  var form = document.getElementById('index-contact-form');
  if (!form || typeof emailjs === 'undefined') return;

  // ※ 보안: EmailJS 대시보드 > Security > Allowed Origins 에 배포 도메인 반드시 등록
  emailjs.init('q7b47N54vdh8Bmh6L');

  /* 연속 제출 방지 (30초 쿨다운) */
  var COOLDOWN_MS  = 30000;
  var lastSubmit   = 0;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* 허니팟 체크: 봇이 hidden 필드를 채우면 조용히 차단 */
    var honey = form.querySelector('[name="_honey"]');
    if (honey && honey.value.trim() !== '') return;

    /* 쿨다운 체크 */
    var now = Date.now();
    if (now - lastSubmit < COOLDOWN_MS) {
      var remaining = Math.ceil((COOLDOWN_MS - (now - lastSubmit)) / 1000);
      alert(remaining + '초 후 다시 시도해주세요.');
      return;
    }

    var btn = document.getElementById('index-submit-btn');
    var originalText = btn.textContent;
    btn.textContent = '전송 중...';
    btn.disabled = true;
    btn.classList.add('opacity-70');

    emailjs.sendForm('service_4c1nbs7', 'template_n9rz7mj', form)
      .then(function () {
        lastSubmit = Date.now();
        btn.textContent = '신청이 완료되었습니다!';
        btn.classList.remove('bg-primary', 'opacity-70');
        btn.classList.add('bg-emerald-500');
        form.reset();
        setTimeout(function () {
          btn.textContent = originalText;
          btn.classList.remove('bg-emerald-500');
          btn.classList.add('bg-primary');
          btn.disabled = false;
        }, 3000);
      })
      .catch(function () {
        /* 사용자에게는 간단한 메시지만, 오류 상세 정보 외부 노출 없음 */
        btn.textContent = '전송 실패. 다시 시도해주세요.';
        btn.classList.remove('bg-primary', 'opacity-70');
        btn.classList.add('bg-red-500');
        setTimeout(function () {
          btn.textContent = originalText;
          btn.classList.remove('bg-red-500');
          btn.classList.add('bg-primary');
          btn.disabled = false;
        }, 3000);
      });
  });
}

renderPricing();
renderContact();
initIndexContactForm();
