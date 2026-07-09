import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3001);

// Middleware
app.use(express.json());

let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

function generateMockResponse(userInput: string): string {
  const input = userInput.toLowerCase();
  if (input.includes("프로젝트") || input.includes("project") || input.includes("rag") || input.includes("의료") || input.includes("페르소나") || input.includes("교통") || input.includes("검색") || input.includes("search")) {
    return `알렉스 리버스의 주요 엔지니어링 프로젝트는 다음과 같습니다:

1. **RAG 기반 의료 질의응답 시스템** (Python, FastAPI, LangChain, ChromaDB)
   - **설명:** 의료 문서를 벡터DB에 저장하고 질문과 관련된 근거 문서를 검색한 뒤, LLM이 검색 결과를 바탕으로 답변을 생성하는 시스템입니다.
   - **역할:** RAG 파이프라인 설계, 문서 임베딩 및 검색 구성, 프롬프트 설계, FastAPI 기반 API 구현.
   - **핵심 성과:** 의료 도메인처럼 신뢰성과 설명 가능성이 중요한 질의응답 서비스의 기본 구조를 구현했습니다.

2. **Dynamic Persona Scheduling Framework** (Python, LLM, Prompt Engineering, NLP)
   - **설명:** 대화 문맥에 따라 필요한 페르소나 정보만 선별적으로 활성화하는 모듈형 프레임워크입니다.
   - **역할:** 페르소나 스케줄링 로직 설계, 프롬프트 구성, 관련성 평가 기준 정의, 모듈형 파이프라인 구현.
   - **핵심 성과:** 프롬프트 효율성과 응답 일관성을 함께 개선할 수 있는 실험 기반을 마련했습니다.

3. **도시 교통량 예측 시스템** (Python, Pandas, LSTM, Time Series)
   - **설명:** 교통량과 기상, 시간대, 요일 등 외부 요인을 활용해 미래 교통 흐름을 예측하는 시계열 모델링 프로젝트입니다.
   - **역할:** 데이터 전처리, 시계열 특성 엔지니어링, LSTM 모델 학습, 예측 결과 분석 및 시각화.
   - **핵심 성과:** 교통 운영자가 특정 시간대의 혼잡 가능성을 미리 확인할 수 있는 분석 기반을 마련했습니다.`;
  }
  if (input.includes("기술") || input.includes("스택") || input.includes("skill") || input.includes("역량") || input.includes("언어") || input.includes("툴")) {
    return `알렉스 리버스의 기술 스택 및 전문 엔지니어링 역량 요약입니다:

- **백엔드/API:** Python, FastAPI 기반 API 구현
- **RAG/LLM:** LangChain, ChromaDB, 문서 임베딩, 유사도 검색, 프롬프트 엔지니어링
- **대화 시스템:** 페르소나 스케줄링, NLP, 관련성 평가, 응답 품질 평가
- **데이터/모델링:** Pandas, LSTM, 시계열 특성 엔지니어링, 예측 결과 시각화
- **도메인 적용:** 의료 질의응답, 대화형 AI, 도시 교통량 예측`;
  }
  if (input.includes("경력") || input.includes("이력") || input.includes("경험") || input.includes("experience") || input.includes("회사") || input.includes("근무")) {
    return `알렉스 리버스의 주요 커리어 요약입니다:

1. **Quantico Systems** (시니어 AI 엔지니어 | 2022 — 현재, 정규직)
   - 4명의 AI/인프라 엔지니어 팀을 리드하며 커스텀 생성형 AI 어시스턴트를 안정적으로 배포, 고객 서비스 응답 시간을 65% 대폭 감축했습니다.
   - Kubernetes 기반의 사내 커스텀 MLOps 플랫폼을 직접 설계하여 모델 배포 주기를 기존 수주에서 수시간 단위로 혁신했습니다.
   - 대규모 언어 모델의 양자화 및 Speculative Decoding 아키텍처를 도입하여 전체 AI 추론 비용을 40% 최적화했습니다.

2. **Nexus Cloud** (데이터 인프라 엔지니어 | 2020 — 2022, 정규직)
   - Apache Parquet 및 Amazon S3 클라우드를 활용해 유연하고 확장 가능한 대규모 데이터 레이크를 구축 및 지속 관리했습니다.
   - 매주 수십억 개 이상의 원시 레코드를 실시간에 준하게 처리하는 자동화된 데이터 품질 감사 도구를 신규 개발했습니다.`;
  }
  if (input.includes("연락") || input.includes("이메일") || input.includes("contact") || input.includes("메일")) {
    return `프로젝트 관련 문의는 이메일로 남겨주세요.

연락처:
- **이메일:** alex.rivers.dev@example.com
- GitHub, LinkedIn 링크는 화면 하단에서 확인할 수 있습니다.`;
  }
  return `안녕하세요! 알렉스 리버스의 AI 어시스턴트(트윈)입니다. 

알렉스의 **RAG/LLM 기술 스택**, **의료 질의응답 시스템**, **페르소나 스케줄링**, **교통량 예측 프로젝트** 등 궁금한 점에 대해 상세하게 답변해 드릴 수 있습니다. 오늘 무엇을 도와드릴까요?`;
}

// API Routes
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid messages format. Expected an array of messages." });
      return;
    }

    // Attempt to get Gemini client or fall back to simulated response
    let ai;
    try {
      ai = getGeminiClient();
    } catch (err: any) {
      console.warn("Gemini API key is missing or invalid. Falling back to mock portfolio response.", err.message);
      const lastUserMessage = messages[messages.length - 1]?.content || "";
      const reply = generateMockResponse(lastUserMessage);
      res.json({ text: reply, isMock: true });
      return;
    }

    const systemInstruction = `당신은 실력 있는 AI 인프라 및 데이터 엔지니어인 알렉스 리버스(Alex Rivers)의 대화형 AI 아시스턴트(AI 트윈)입니다. 
알렉스의 이력서와 포트폴리오를 기반으로 성실하고 구체적이며 전문적으로 한국어로 답변해주세요.
답변할 때는 친절하고 격식 있게 경어체를 사용해주세요.

[알렉스 리버스 프로필]
- 역할: RAG, LLM 기반 대화 시스템, 시계열 예측 파이프라인을 구현하는 AI/데이터 엔지니어.
- 핵심 역량: Python, FastAPI, LangChain, ChromaDB, 문서 임베딩, 프롬프트 엔지니어링, NLP, Pandas, LSTM, 시계열 분석, 데이터 시각화.
- 주요 프로젝트:
  1. RAG 기반 의료 질의응답 시스템 (Python, FastAPI, LangChain, ChromaDB, LLM, Embedding)
     - 설명: 의료 문서 검색 결과를 근거로 답변을 생성하는 검색 증강 생성 시스템.
     - 구현: 문서 청크 분할, 임베딩 생성, ChromaDB 저장, top-k 유사도 검색, 근거 기반 프롬프트 구성, FastAPI 엔드포인트 구현.
     - 역할: RAG 파이프라인 설계, 문서 임베딩 및 검색 구성, 프롬프트 설계, API 구현.
  2. Dynamic Persona Scheduling Framework (Python, LLM, Prompt Engineering, NLP, Evaluation Metric)
     - 설명: 대화 문맥에 따라 필요한 페르소나 정보만 선별적으로 활성화하는 프레임워크.
     - 구현: 페르소나 단위 분리, 사용자 발화와 대화 히스토리 기반 관련성 점수 계산, 선택 페르소나 프롬프트 삽입, 응답 품질 평가.
     - 역할: 페르소나 스케줄링 로직 설계, 프롬프트 구성, 관련성 평가 기준 정의.
  3. 도시 교통량 예측 시스템 (Python, Pandas, LSTM, Deep Learning, Time Series, Visualization)
     - 설명: 교통량과 외부 요인을 활용해 미래 교통 흐름을 예측하는 시계열 모델링 프로젝트.
     - 구현: 교통량/기상 데이터 통합, 시간대/요일/공휴일 특성 생성, LSTM 모델 학습, 예측값과 실제값 비교 시각화.
     - 역할: 데이터 전처리, 시계열 특성 엔지니어링, 모델 학습, 예측 결과 분석 및 시각화.
- 커리어 패스 (경력):
  1. Quantico Systems (시니어 AI 엔지니어, 2022년 - 현재, 정규직)
     - 4명의 엔지니어로 구성된 팀을 이끌어 생성형 AI 어시스턴트를 배포하였고, 이를 통해 고객 서비스 응답 시간을 65% 단축함.
     - Kubernetes 기반 커스텀 MLOps 플랫폼을 아키텍처링하여 모델 배포 주기를 수주에서 수시간으로 단축함.
     - 모델 양자화(Quantization) 및 Speculative Decoding 구현을 통해 추론 비용을 40% 최적화함.
  2. Nexus Cloud (데이터 인프라 엔지니어, 2020년 - 2022년, 정규직)
     - Apache Parquet 및 Amazon S3를 활용한 대규모 데이터 레이크를 구축 및 유지 관리함.
     - 매주 수십억 개의 레코드를 처리하는 자동화된 데이터 품질 감사 도구를 개발함.
- 연락처:
  - 이메일: alex.rivers.dev@example.com
  - GitHub, LinkedIn, Twitter 링크를 제공함.

답변 가이드라인:
- 알렉스 본인이 대답하는 것처럼 말하거나, 혹은 "알렉스의 AI 아시스턴트"로서 알렉스의 입장을 상세히 대변할 수 있습니다. 
- 알렉스의 전문성과 기술 스택(RAG, LLM, FastAPI, LangChain, ChromaDB, 페르소나 스케줄링, LSTM, 시계열 분석 등)에 대해 물어보면 구체적인 구현 관점으로 전문적으로 답해주세요.
- 포트폴리오에 없는 가상의 경력을 지어내지 마세요.`;

    // Map messages array to Gemini contents SDK structure
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    const replyText = response.text || "답변을 생성할 수 없습니다.";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    res.status(500).json({ error: error.message || "An error occurred during chat generation." });
  }
});

// Start full-stack server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { port: Number(process.env.VITE_HMR_PORT || 24679) },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
