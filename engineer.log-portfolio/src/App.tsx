import React, { useState } from "react";
import { 
  Terminal, 
  Menu, 
  X, 
  ChevronRight, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  ExternalLink, 
  Code, 
  MessageSquare,
  Sparkles,
  Server,
  Layers,
  Cpu
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { projectsData, experiencesData } from "./data";
import AiAssistant from "./components/AiAssistant";
import ContactModal from "./components/ContactModal";

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const openContactModal = () => {
    setIsContactModalOpen(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="bg-[#fafafa] text-[#1f2937] font-sans antialiased min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-950">
      
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-[#e2e8f0] h-16">
        <div className="flex justify-between items-center px-6 md:px-12 max-w-7xl mx-auto h-full">
          {/* Logo / Brand */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#0f172a] text-white flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm">
              <Terminal className="w-4.5 h-4.5 text-emerald-400" />
            </div>
            <span className="font-extrabold tracking-tighter text-lg text-[#0f172a] font-mono">
              ENGINEER.LOG
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-slate-600 hover:text-emerald-600 transition-colors text-sm font-semibold uppercase tracking-wider">
              홈
            </a>
            <a href="#ai-assistant" className="text-slate-600 hover:text-emerald-600 transition-colors text-sm font-semibold uppercase tracking-wider">
              어시스턴트
            </a>
            <a href="#projects" className="text-slate-600 hover:text-emerald-600 transition-colors text-sm font-semibold uppercase tracking-wider">
              프로젝트
            </a>
            <a href="#experience" className="text-slate-600 hover:text-emerald-600 transition-colors text-sm font-semibold uppercase tracking-wider">
              경력
            </a>
            <button 
              onClick={openContactModal}
              className="bg-[#059669] hover:bg-emerald-700 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-sm active:scale-95 transition-all cursor-pointer"
            >
              연락하기
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-xs"
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl p-6 flex flex-col gap-6 md:hidden"
            >
              <div className="flex items-center justify-between mb-4 border-b border-[#e5e7eb] pb-4">
                <span className="font-extrabold tracking-tighter text-lg text-emerald-600 font-mono flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-[#0f172a]" /> MENU
                </span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                <a 
                  href="#home" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 text-slate-600 hover:text-emerald-600 hover:bg-[#f1f5f9] transition-all rounded-lg text-sm font-bold"
                >
                  홈
                </a>
                <a 
                  href="#ai-assistant" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 text-slate-600 hover:text-emerald-600 hover:bg-[#f1f5f9] transition-all rounded-lg text-sm font-bold"
                >
                  어시스턴트
                </a>
                <a 
                  href="#projects" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 text-slate-600 hover:text-emerald-600 hover:bg-[#f1f5f9] transition-all rounded-lg text-sm font-bold"
                >
                  프로젝트
                </a>
                <a 
                  href="#experience" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 text-slate-600 hover:text-emerald-600 hover:bg-[#f1f5f9] transition-all rounded-lg text-sm font-bold"
                >
                  경력
                </a>
              </div>

              <div className="mt-auto border-t border-[#e5e7eb] pt-6 space-y-3">
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openContactModal();
                  }}
                  className="w-full bg-[#059669] hover:bg-emerald-700 text-white py-3 rounded-lg text-sm font-semibold shadow-sm text-center block cursor-pointer"
                >
                  이메일 문의
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <main className="mt-16 flex-1">
        
        {/* Hero Section */}
        <section id="home" className="relative flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto py-16 md:py-28 overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 bg-white text-emerald-700 font-mono text-xs font-semibold rounded-full mb-6 border border-emerald-100 shadow-sm">
              <span className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span>AI/Data Project Portfolio</span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-extrabold text-[#0f172a] leading-[1.1] tracking-tight mb-6 font-sans"
            >
              알렉스 리버스 <span className="text-[#515f74] font-medium font-mono text-2xl md:text-3xl block md:inline md:ml-3">(Alex Rivers)</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-2xl md:text-3.5xl font-bold text-slate-600 leading-snug tracking-tight mb-8"
            >
              RAG, LLM 대화 시스템, 시계열 예측 프로젝트를 구현하고 정리합니다.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
              <a 
                href="#ai-assistant"
                className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-6 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2.5 shadow-sm hover:shadow-md transition-all duration-300 active:scale-98"
              >
                <MessageSquare className="w-4.5 h-4.5 text-emerald-400" />
                <span>AI 어시스턴트와 상담하기</span>
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* Two-Column Responsive Content Grid */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            
            {/* Left Column: Fixed / Sticky AI Chat Widget */}
            <aside className="w-full lg:w-[380px] xl:w-[420px] shrink-0">
              <div className="mb-6">
                <h2 className="text-xl font-bold tracking-tight text-[#0f172a] flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#059669]" />
                  <span>AI 포트폴리오 어시스턴트</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  프로젝트와 사용 기술을 대화형으로 확인할 수 있습니다.
                </p>
              </div>
              <AiAssistant />
            </aside>

            {/* Right Column: Projects, Career, and Custom Highlights */}
            <div className="flex-1 space-y-16">
              
              {/* Projects Section */}
              <section id="projects" className="scroll-mt-24">
                <div className="mb-8 border-b border-[#e5e7eb] pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Server className="w-5.5 h-5.5 text-[#059669]" />
                    <h2 className="text-2xl font-bold tracking-tight text-[#0f172a]">AI/Data 프로젝트</h2>
                  </div>
                  <p className="text-sm text-slate-500">RAG, 대화 시스템, 시계열 예측 중심의 구현 사례입니다.</p>
                </div>

                <div className="space-y-8">
                  {projectsData.map((project) => (
                    <motion.div 
                      key={project.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5 }}
                      className="bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col"
                    >
                      {/* Project Image (Optional, default featured badge) */}
                      {project.featured && project.imageUrl ? (
                        <div className="aspect-video w-full relative overflow-hidden bg-slate-900">
                          <img 
                            src={project.imageUrl} 
                            alt={project.title} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 opacity-90"
                          />
                          <div className="absolute top-4 right-4 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>Featured Project</span>
                          </div>
                        </div>
                      ) : null}

                      <div className="p-6 md:p-8 flex-1 flex flex-col">
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.techStack.map((tech) => (
                            <span 
                              key={tech}
                              className="px-2.5 py-1 bg-[#f1f5f9] text-slate-700 font-mono text-[11px] font-semibold rounded border border-slate-200 uppercase tracking-wide"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-xl font-bold text-[#0f172a] mb-3 group-hover:text-emerald-600 transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-sm text-slate-600 mb-6 leading-relaxed flex-1">
                          {project.description}
                        </p>

                        {/* Metadata Grid */}
                        <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#cbd5e1] mb-6 text-center text-xs">
                          <div>
                            <p className="text-slate-400 font-medium mb-0.5">개발 기간</p>
                            <p className="text-[#0f172a] font-bold font-mono">{project.duration}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 font-medium mb-0.5">팀 구성</p>
                            <p className="text-[#0f172a] font-bold font-mono">{project.teamSize}</p>
                          </div>
                          <div>
                            <p className="text-slate-400 font-medium mb-0.5">담당 역할</p>
                            <p className="text-[#0f172a] font-bold font-mono">{project.role}</p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3 mt-auto">
                          {project.featured ? (
                            <>
                              <button 
                                onClick={openContactModal}
                                className="flex-1 px-4 py-2.5 bg-[#0f172a] hover:bg-[#1e293b] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-95 cursor-pointer"
                              >
                                <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                                <span>프로젝트 문의</span>
                              </button>
                              <a 
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 px-4 py-2.5 border border-[#cbd5e1] text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>GitHub 저장소</span>
                              </a>
                            </>
                          ) : (
                            <>
                              <a 
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 px-4 py-2.5 border border-[#cbd5e1] text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95"
                              >
                                <Code className="w-3.5 h-3.5 text-[#059669]" />
                                <span>소스 코드 상세 보기</span>
                              </a>
                              <button 
                                onClick={openContactModal}
                                className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold border border-slate-200 transition-all active:scale-95 cursor-pointer"
                              >
                                <span>문의하기</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Career Path (Timeline) Section */}
              <section id="experience" className="pt-8 border-t border-[#cbd5e1] scroll-mt-24">
                <div className="mb-10">
                  <div className="flex items-center gap-2 mb-1">
                    <Layers className="w-5.5 h-5.5 text-[#059669]" />
                    <h2 className="text-2xl font-bold tracking-tight text-[#0f172a]">커리어 히스토리 (Career Trajectory)</h2>
                  </div>
                  <p className="text-sm text-slate-500">주요 경력과 담당 업무를 간단히 정리했습니다.</p>
                </div>

                <div className="relative border-l-2 border-[#cbd5e1] pl-8 ml-3 space-y-12">
                  {experiencesData.map((exp) => (
                    <motion.div 
                      key={exp.id}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5 }}
                      className="relative"
                    >
                      {/* Timeline Dot */}
                      <span className="absolute -left-[41px] top-1.5 w-4.5 h-4.5 bg-white border-4 border-[#059669] rounded-full shadow-xs" />

                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                        <h3 className="text-lg font-bold text-[#0f172a] tracking-tight">
                          {exp.role}
                        </h3>
                        <span className="font-mono text-xs font-bold text-slate-600 bg-white border border-[#cbd5e1] px-2.5 py-1 rounded-md shrink-0">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-[#059669] text-sm font-bold mb-4 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-[#059669] rounded-full" />
                        <span>{exp.company}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-400 font-medium text-xs">{exp.employmentType}</span>
                      </p>

                      {/* Display as bullet list if present, otherwise paragraph description */}
                      {exp.bullets ? (
                        <ul className="custom-list space-y-2.5 text-sm text-slate-600 max-w-3xl leading-relaxed pl-4">
                          {exp.bullets.map((bullet, idx) => (
                            <li key={idx} className="relative">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl bg-white border border-slate-100 p-4 rounded-xl shadow-xs">
                          {exp.description}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </section>

            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#e2e8f0] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Terminal className="w-5 h-5 text-[#059669]" />
              <span className="font-extrabold font-mono tracking-tighter text-base text-[#0f172a]">
                ENGINEER.LOG
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono font-medium">
              © 2026 AI/Data Portfolio. Engineered with extreme precision.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-slate-700 transition-colors flex items-center gap-1 text-xs font-semibold"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-slate-700 transition-colors flex items-center gap-1 text-xs font-semibold"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-slate-700 transition-colors flex items-center gap-1 text-xs font-semibold"
            >
              <Twitter className="w-4 h-4" />
              <span>Twitter</span>
            </a>
            <a 
              href="mailto:alex.rivers.dev@example.com" 
              className="text-slate-400 hover:text-slate-700 transition-colors flex items-center gap-1 text-xs font-semibold"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />

    </div>
  );
}
