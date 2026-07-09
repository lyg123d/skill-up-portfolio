import { Project, Experience } from "./types";

export const projectsData: Project[] = [
  {
    id: "medical-rag",
    title: "RAG 기반 의료 질의응답 시스템",
    description: "의료 문서를 벡터DB에 저장하고, 질문과 관련된 근거를 검색해 LLM 답변에 반영하는 RAG 질의응답 시스템입니다.",
    techStack: ["Python", "FastAPI", "LangChain", "ChromaDB", "LLM", "Embedding"],
    duration: "프로젝트",
    teamSize: "개인/구현",
    role: "RAG 파이프라인 설계",
    featured: true,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5qlN84pgrK0Ls57aaRkdqHLlH7iIIgKsjIGxozDcgGMytN6yRvdCb8EZqGmAD5et7Yme0ZDV53ZFD_BVtKbUysATksgGW2JBqRLHeUnvVAyzD2bHnYko9hNdMbozhW_-3pcIj5HWEcrICSRD0661icL0vDgy-AcKvrAY_jpvCJIisFVHlufLTrjr2ubm0fSVKhDsvmzOGg5J5HIa-qNFejydsHemeBTHB93VxGIPRZN8_7dkKTieP",
    liveUrl: "#",
    githubUrl: "https://github.com/example/medical-rag"
  },
  {
    id: "persona-scheduling",
    title: "Dynamic Persona Scheduling Framework",
    description: "대화 문맥에 맞는 페르소나 정보만 선택해 프롬프트에 반영하는 모듈형 스케줄링 프레임워크입니다.",
    techStack: ["Python", "LLM", "Prompt Engineering", "NLP", "Evaluation Metric"],
    duration: "프로젝트",
    teamSize: "모듈형 구현",
    role: "스케줄링 로직 설계",
    featured: false,
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: "traffic-forecast",
    title: "도시 교통량 예측 시스템",
    description: "교통량, 날씨, 시간 정보를 활용해 미래 교통 흐름을 예측하는 LSTM 기반 시계열 분석 프로젝트입니다.",
    techStack: ["Python", "Pandas", "LSTM", "Deep Learning", "Time Series", "Visualization"],
    duration: "프로젝트",
    teamSize: "분석 파이프라인",
    role: "모델 학습/시각화",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/example/traffic-forecast"
  }
];

export const experiencesData: Experience[] = [
  {
    id: "exp1",
    role: "시니어 AI 엔지니어 (Senior AI Engineer)",
    company: "Quantico Systems",
    period: "2022 — 현재",
    employmentType: "정규직",
    bullets: [
      "4명의 엔지니어로 구성된 팀을 이끌어 생성형 AI 어시스턴트를 성공적으로 배포하여, 최종 고객 서비스 평균 응답 시간을 65% 대폭 단축했습니다.",
      "Kubernetes 기반의 사내 사설 MLOps 플랫폼을 신규 아키텍처링하여 분산 학습 및 모델 배포 주기를 수주 단위에서 수시간 단위로 대폭 단축했습니다.",
      "대규모 언어 모델(LLM) 대상 양자화(Quantization) 및 Speculative Decoding 아키텍처를 도입하여 AI 인프라 추론 클라우드 비용을 40% 수준으로 크게 최적화했습니다."
    ]
  },
  {
    id: "exp2",
    role: "데이터 인프라 엔지니어 (Data Infrastructure Engineer)",
    company: "Nexus Cloud",
    period: "2020 — 2022",
    employmentType: "정규직",
    description: "Apache Parquet 파일 포맷 및 Amazon S3 대용량 분산 스토리지를 활용한 견고하고 고도화된 대규모 데이터 레이크를 설계 및 유지 관리했습니다. 매주 수십억 건의 대량 트랜잭션 레코드를 안전하게 검사하는 분산 배치형 자동화 데이터 품질 감사 파이프라인 도구를 개발했습니다."
  }
];
