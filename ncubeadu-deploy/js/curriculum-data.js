/* 커리큘럼 데이터 - 코드와 분리하여 관리 */

const LECTURES = [
    {
        id: "01",
        title: "LLM 기초: 인공지능과 대화하는 원리와 이해",
        desc: "단순 질답을 넘어 AI가 언어를 생성하는 메커니즘을 파악하고, 비즈니스 파트너로서의 역할을 정립합니다.",
        href: "lecture-01.html"
    },
    {
        id: "02",
        title: "프롬프트 엔지니어링: 정교한 업무 지시 체계 설계",
        desc: "AI의 잠재력을 200% 끌어내는 명령 구조화(SOP 설계) 기법과 효과적인 비즈니스 큐를 학습합니다.",
        href: "lecture-02.html"
    },
    {
        id: "03",
        title: "멀티모달 시너지: 텍스트를 넘어 시청각 정보 통합 활용",
        desc: "이미지 분석, 음성 대화 등 다양한 모달리티를 결합하여 복합적인 업무를 해결하는 고급 활용법을 다룹니다.",
        href: "lecture-03.html"
    },
    {
        id: "04",
        title: "퍼스널 브랜딩: AI와 함께 빌드업하는 나만의 자서전",
        desc: "개인의 역사를 데이터화하고 AI의 문학적 감성을 더해 세상에 단 하나뿐인 개인 기록물을 완성합니다.",
        href: "lecture-04.html"
    },
    {
        id: "05",
        title: "정보 큐레이션: 초정밀 여행 가이드 및 일정 최적화",
        desc: "실시간 데이터와 취향 필터링을 결합하여 가이드북 수준의 상세 이동 경로와 로컬 정보를 추출합니다.",
        href: "lecture-05.html"
    },
    {
        id: "06",
        title: "언어의 마법: 클릭을 부르는 블로그 및 SNS 콘텐츠 전략",
        desc: "타겟 오디언스 분석을 바탕으로 바이럴이 보장되는 고품질 텍스트 콘텐츠를 기획하고 자동 생성합니다.",
        href: "lecture-06.html"
    },
    {
        id: "07",
        title: "비주얼 디렉팅: 무료 AI 도구 실무 이미지 생성",
        desc: "브랜드 가이드라인에 부합하는 상업용 이미지와 그래픽 요소들을 저작권 문제없이 생성하는 법을 배웁니다.",
        href: "lecture-07.html"
    },
    {
        id: "08",
        title: "지식의 압축: 논문, 보고서 등 대형 문서 인사이트 추출",
        desc: "방대한 텍스트 속에서 필요한 핵심 데이터만 즉각적으로 요약하고 비즈니스 액션 플랜을 도출합니다.",
        href: "lecture-08.html"
    },
    {
        id: "09",
        title: "품질 정교화: AI 결과물을 전문가 수준으로 고도화하는 법",
        desc: "할루시네이션(망상) 검수 및 인간의 직관을 결합하여 즉시 실무에 제출 가능한 품질로 다듬는 마무리 공정.",
        href: "lecture-09.html"
    },
    {
        id: "10",
        title: "AI 건강 동반자: 시니어를 위한 나만의 건강 관리 비서",
        desc: "건강 정보를 AI로 빠르게 찾고 신뢰성을 검증하며, 나만의 건강 일지와 맞춤형 운동·식단 루틴을 AI와 함께 완성합니다.",
        href: "lecture-10.html"
    },
    {
        id: "11",
        title: "스마트 시니어 라이프: AI로 완성하는 풍요롭고 즐거운 일상",
        desc: "AI를 활용해 가족과 더 따뜻하게 소통하고, 소중한 사진을 정리하며, 여가·취미 생활을 더욱 풍요롭게 즐기는 법을 배웁니다.",
        href: "lecture-11.html"
    },
    {
        id: "12",
        title: "종합 성과 프로젝트: 나만의 AI 마스터플랜 완성",
        desc: "12강 전체 학습을 통합하여 나만의 AI 활용 워크플로우를 설계하고, AI 리터러시 로드맵을 수립해 미래를 향한 실행 계획을 확정합니다.",
        href: "lecture-12.html"
    }
];

const PREMIUM_COURSES = [
    {
        id: "01",
        tag: "Efficiency",
        tagStyle: "bg-slate-900 text-white",
        title: "데이터 무한 생산성: 엑셀 및 비즈니스 데이터 시각화 자동화",
        desc: "복잡한 함수 고민 없이 AI가 방대한 로우 데이터를 분석하고 차트 및 리포트까지 즉시 생성하는 고성능 자동화 공정을 학습합니다.",
        highlight: false
    },
    {
        id: "02",
        tag: "Document Elite",
        tagStyle: "bg-slate-900 text-white",
        title: "문서 워크플로우 자동화: 하이엔드 제안서 및 계약서 설계",
        desc: "시장 조사부터 구조 설계, 레이아웃 기획까지 AI가 전문 디렉터 수준으로 수행하는 프리미엄 문서 자동화 체계를 구축합니다.",
        highlight: false
    },
    {
        id: "03",
        tag: "Creative Logic",
        tagStyle: "bg-slate-900 text-white",
        title: "디자인 창작 가교: 브랜드 소재 및 UI 시안 전략적 대량 생성",
        desc: "AI 디자인 툴의 한계를 넘어, 브랜드 가용 리소스를 전략적으로 대량 생산하고 품질을 검수하는 아트 디렉팅 과정을 마스터합니다.",
        highlight: false
    },
    {
        id: "04",
        tag: "New Technology",
        tagStyle: "bg-primary text-white",
        title: "Agentic AI: 스스로 문제를 정의하고 해결하는 에이전트의 이해",
        desc: "단순 질답을 넘어, 여러 도구를 자유자재로 다루며 스스로 계획을 짜고 업무를 완수하는 차세대 에이전트 AI의 메커니즘을 상세 분석합니다.",
        highlight: false
    },
    {
        id: "05",
        tag: "Expert Class",
        tagStyle: "bg-primary text-white",
        title: "로컬 AI 에이전트: 보안 환경 내 구축 및 실무 설치 튜토리얼",
        desc: "보안이 중요한 기업 환경을 위해 클라우드가 아닌 로컬 서버에 AI 에이전트를 설치, 최적화하고 실제 업무에 도입하는 전 과정을 다룹니다.",
        subtitle: "최상위 수준의 보안과 맞춤형 인프라 구축.",
        highlight: true
    }
];
