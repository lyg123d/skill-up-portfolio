import React, { useState } from "react";
import { X, Mail, CheckCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [emailForm, setEmailForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailForm.name || !emailForm.email || !emailForm.message) return;
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setEmailForm({ name: "", email: "", subject: "", message: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-[#0f172a]/40 backdrop-blur-sm z-[90] flex items-center justify-center p-4">
        {/* Modal Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetForm}
          className="absolute inset-0"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-white rounded-2xl shadow-xl border border-[#cbd5e1] max-w-lg w-full overflow-hidden relative z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#e5e7eb] flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0f172a] font-sans flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#059669]" />
              <span>이메일 문의</span>
            </h3>
            <button
              onClick={resetForm}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!isSubmitted ? (
            <>
              {/* Scrollable Form Body */}
              <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">성함</label>
                    <input
                      type="text"
                      required
                      value={emailForm.name}
                      onChange={(e) => setEmailForm({ ...emailForm, name: e.target.value })}
                      placeholder="홍길동"
                      className="w-full bg-white border border-[#cbd5e1] focus:border-[#0f172a] focus:ring-1 focus:ring-[#0f172a] rounded-lg p-2.5 text-sm text-[#1f2937] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">이메일</label>
                    <input
                      type="email"
                      required
                      value={emailForm.email}
                      onChange={(e) => setEmailForm({ ...emailForm, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-white border border-[#cbd5e1] focus:border-[#0f172a] focus:ring-1 focus:ring-[#0f172a] rounded-lg p-2.5 text-sm text-[#1f2937] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">제목</label>
                    <input
                      type="text"
                      value={emailForm.subject}
                      onChange={(e) => setEmailForm({ ...emailForm, subject: e.target.value })}
                      placeholder="프로젝트 관련 문의"
                      className="w-full bg-white border border-[#cbd5e1] focus:border-[#0f172a] focus:ring-1 focus:ring-[#0f172a] rounded-lg p-2.5 text-sm text-[#1f2937] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">내용</label>
                    <textarea
                      required
                      rows={4}
                      value={emailForm.message}
                      onChange={(e) => setEmailForm({ ...emailForm, message: e.target.value })}
                      placeholder="문의 내용을 작성해주세요."
                      className="w-full bg-white border border-[#cbd5e1] focus:border-[#0f172a] focus:ring-1 focus:ring-[#0f172a] rounded-lg p-2.5 text-sm text-[#1f2937] outline-none transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#0f172a] hover:bg-[#1e293b] text-white py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98"
                  >
                    <span>문의 보내기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 text-center space-y-4 flex flex-col items-center justify-center"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#059669] flex items-center justify-center mb-2">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-[#0f172a]">접수가 성공적으로 완료되었습니다!</h4>
              <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
                내용을 확인한 뒤 기재해 주신 이메일로 회신하겠습니다.
              </p>
              <button
                onClick={resetForm}
                className="mt-4 px-6 py-2.5 bg-[#0f172a] hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-all cursor-pointer"
              >
                창 닫기
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
