import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, Terminal, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Message } from "../types";

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "assistant",
      content: "안녕하세요! 알렉스의 AI 트윈입니다. 알렉스의 이력서와 프로젝트 기록을 학습했습니다. 오늘 무엇을 도와드릴까요?",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    { label: "최근 프로젝트는?", query: "최근 어떤 프로젝트를 하셨나요?" },
    { label: "기술 스택?", query: "주요 다루는 기술 스택과 프로그래밍 언어가 무엇인가요?" },
    { label: "경력 사항?", query: "알렉스님의 주요 경력과 약력을 알려주세요." },
  ];

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Math.random().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");
      // Map history for API
      const history = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch(apiBaseUrl ? `${apiBaseUrl}/chat` : "/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiBaseUrl ? { question: text } : { messages: history }),
      });

      if (!response.ok) {
        throw new Error("서버와의 통신에 실패했습니다.");
      }

      const data = await response.json();
      const assistantMessage: Message = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.answer || data.text,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        id: Math.random().toString(),
        role: "assistant",
        content: "죄송합니다. 메시지를 처리하는 도중 일시적인 네트워크 오류가 발생했습니다. 다시 시도해 주세요.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <div id="ai-assistant" className="bg-white border border-[#e5e7eb] rounded-2xl shadow-sm overflow-hidden flex flex-col h-[550px] lg:h-[calc(100vh-220px)] sticky top-24">
      {/* Chat Header */}
      <div className="p-4 border-b border-[#e5e7eb] bg-[#f8fafc] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0f172a] text-white flex items-center justify-center shadow-inner">
            <Bot className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-bold text-sm text-[#0f172a]">Assistant.v1</p>
              <span className="inline-block px-1.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-semibold rounded border border-emerald-100 uppercase tracking-widest">Twin</span>
            </div>
            <p className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              온라인 및 대화 가능
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400 font-mono">
          <Terminal className="w-3.5 h-3.5" />
          <span>LLM.3.5</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scroll bg-white">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-3 max-w-[85%] ${message.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
            >
              {/* Message Avatar */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                message.role === "user" ? "bg-[#515f74] text-white" : "bg-[#f1f5f9] text-[#0f172a]"
              }`}>
                {message.role === "user" ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4 text-[#059669]" />
                )}
              </div>

              {/* Message Bubble */}
              <div className={`rounded-2xl p-3 text-sm leading-relaxed ${
                message.role === "user"
                  ? "bg-[#0f172a] text-white rounded-tr-none shadow-sm"
                  : "bg-[#f8fafc] text-[#1f2937] rounded-tl-none border border-[#e5e7eb]"
              }`}>
                {message.content.split("\n").map((paragraph, idx) => (
                  <p key={idx} className={idx > 0 ? "mt-2" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-lg bg-[#f1f5f9] text-[#0f172a] flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-[#059669]" />
            </div>
            <div className="bg-[#f8fafc] rounded-2xl rounded-tl-none p-3 border border-[#e5e7eb] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Footer/Input Area */}
      <div className="p-4 bg-white border-t border-[#e5e7eb] space-y-3">
        {/* Quick Suggestions */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {suggestions.map((s, index) => (
            <button
              key={index}
              onClick={() => handleSendMessage(s.query)}
              disabled={isLoading}
              className="whitespace-nowrap px-3 py-1 bg-[#f1f5f9] text-slate-600 hover:text-[#059669] hover:bg-emerald-50 hover:border-emerald-200 border border-[#e5e7eb] text-xs font-medium rounded-full transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* TextInput Box */}
        <div className="relative flex items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={isLoading}
            placeholder="알렉스의 AI Twin에게 질문을 남겨보세요..."
            className="w-full bg-[#f8fafc] border border-[#cbd5e1] focus:border-[#0f172a] focus:ring-1 focus:ring-[#0f172a] rounded-xl py-2.5 pl-4 pr-12 text-sm text-[#1f2937] outline-none transition-colors duration-200 placeholder:text-slate-400 disabled:opacity-75"
          />
          <button
            onClick={() => handleSendMessage(inputValue)}
            disabled={!inputValue.trim() || isLoading}
            className="absolute right-2 text-white bg-[#0f172a] hover:bg-[#1e293b] disabled:bg-slate-200 disabled:text-slate-400 p-2 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
