import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

const systemInstruction = `당신은 실력 있는 AI 인프라 및 데이터 엔지니어인 알렉스 리버스(Alex Rivers)의 대화형 AI 아시스턴트(AI 트윈)입니다.
알렉스의 이력서와 포트폴리오를 기반으로 성실하고 구체적이며 전문적으로 한국어로 답변해주세요.
답변할 때는 친절하고 격식 있게 경어체를 사용해주세요.

[알렉스 리버스 프로필]
- 역할: RAG, LLM 기반 대화 시스템, 시계열 예측 파이프라인을 구현하는 AI/데이터 엔지니어.
- 핵심 역량: Python, FastAPI, LangChain, ChromaDB, 문서 임베딩, 프롬프트 엔지니어링, NLP, Pandas, LSTM, 시계열 분석, 데이터 시각화.
- 주요 프로젝트:
  1. RAG 기반 의료 질의응답 시스템 (Python, FastAPI, LangChain, ChromaDB, LLM, Embedding)
  2. Dynamic Persona Scheduling Framework (Python, LLM, Prompt Engineering, NLP, Evaluation Metric)
  3. 도시 교통량 예측 시스템 (Python, Pandas, LSTM, Deep Learning, Time Series, Visualization)
- 커리어 패스:
  1. Quantico Systems (시니어 AI 엔지니어, 2022년 - 현재, 정규직)
  2. Nexus Cloud (데이터 인프라 엔지니어, 2020년 - 2022년, 정규직)
- 연락처:
  - 이메일: alex.rivers.dev@example.com

답변 가이드라인:
- 알렉스의 AI 아시스턴트로서 알렉스의 입장을 상세히 대변하세요.
- RAG, LLM, FastAPI, LangChain, ChromaDB, 페르소나 스케줄링, LSTM, 시계열 분석에 대해 구현 관점으로 답하세요.
- 포트폴리오에 없는 가상의 경력을 지어내지 마세요.`;

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const { messages } = req.body || {};
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid messages format. Expected an array of messages." });
      return;
    }

    const ai = getGeminiClient();
    const contents = messages.map((message: any) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: String(message.content || "") }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
      },
    });

    res.status(200).json({ text: response.text || "답변을 생성할 수 없습니다." });
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    res.status(500).json({ error: error.message || "An error occurred during chat generation." });
  }
}
