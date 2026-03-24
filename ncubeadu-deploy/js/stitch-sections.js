/* NcubeAdu - Curriculum Sections (Badge Text Update) */

function renderCurriculum() {
  document.getElementById('curriculum-container').innerHTML = `
  <section id="curriculum" class="max-w-7xl mx-auto reveal">
    <div class="text-center mb-16">
      <span class="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-4 block border-b-2 border-primary/20 pb-2 w-fit mx-auto">Professional Curriculum</span>
      <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">성장을 위한 최적의 학습 경로</h2>
      <p class="text-slate-500 max-w-2xl mx-auto mt-6">NcubeAdu는 당신의 현재와 미래를 연결하는 실전 중심의 교육을 제공합니다.</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <!-- 초급 과정 -->
      <div class="commercial-card p-10 md:p-12 flex flex-col items-start bg-white rounded-[2rem]">
        <div class="flex justify-between items-start w-full mb-10">
          <div class="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-3xl">menu_book</span>
          </div>
          <!-- Badge Updated: AI에 대한 이해와 활용 -->
          <span class="px-5 py-2 bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-full">AI에 대한 이해와 활용</span>
        </div>
        <h3 class="text-2xl font-extrabold text-slate-900 mb-4">초급 과정 (시니어/입문자)</h3>
        <p class="text-slate-500 mb-10 leading-relaxed text-sm">AI의 기초 개념부터 실생활 도구 활용까지, 누구나 쉽게 이해하고 바로 사용할 수 있는 입문 코스입니다.</p>
        <ul class="space-y-4 mb-12 text-sm font-medium text-slate-600">
          <li class="flex items-center gap-3"><span class="material-symbols-outlined text-primary text-[18px]">check_circle</span> 생성형 AI의 기본 원리 및 문해력 기초</li>
          <li class="flex items-center gap-3"><span class="material-symbols-outlined text-primary text-[18px]">check_circle</span> ChatGPT를 활용한 실무 효율 극대화 기초</li>
          <li class="flex items-center gap-3"><span class="material-symbols-outlined text-primary text-[18px]">check_circle</span> 이미지/영상 AI 도구 체험 및 제작 기초</li>
        </ul>
        <a href="#contact" onclick="gtag('event','advanced_inquiry',{'button':'교육과정 보러가기'})" class="mt-auto group flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all uppercase tracking-widest text-xs">교육과정 보러가기 <span class="material-symbols-outlined text-sm">east</span></a>
      </div>
      
      <!-- 심화 과정 -->
      <div class="commercial-card p-10 md:p-12 flex flex-col items-start bg-white rounded-[2rem] border-primary/20 shadow-2xl shadow-rose-100/50">
        <div class="flex justify-between items-start w-full mb-10">
          <div class="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-3xl">psychology</span>
          </div>
          <!-- Badge Updated: AI를 활용한 실무 효율화 -->
          <span class="px-5 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full">AI를 활용한 실무 효율화</span>
        </div>
        <h3 class="text-2xl font-extrabold text-slate-900 mb-4">심화 과정 (성인/실무자)</h3>
        <p class="text-slate-500 mb-10 leading-relaxed text-sm">업무 자동화 및 비즈니스 인사이트 도출 등 실제 현업의 문제를 AI로 해결하는 실무 역량 극대화 과정입니다.</p>
        <ul class="space-y-4 mb-12 text-sm font-medium text-slate-600">
          <li class="flex items-center gap-3"><span class="material-symbols-outlined text-primary text-[18px]">check_circle</span> 고급 프롬프트 설계 및 비즈니스 워크플로우 최적화</li>
          <li class="flex items-center gap-3"><span class="material-symbols-outlined text-primary text-[18px]">check_circle</span> 실전 업무용 AI Agent 구축 및 사내 시스템 연동</li>
          <li class="flex items-center gap-3"><span class="material-symbols-outlined text-primary text-[18px]">check_circle</span> AI 도입 컨설팅 및 데이터 보안 프로세스 수립</li>
        </ul>
        <a href="#contact" onclick="gtag('event','advanced_inquiry',{'button':'교육과정 보러가기'})" class="mt-auto group flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all uppercase tracking-widest text-xs">교육과정 보러가기 <span class="material-symbols-outlined text-sm">east</span></a>
      </div>
    </div>
  </section>`;
}

renderCurriculum();
