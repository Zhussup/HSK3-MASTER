// import React, { useState } from "react";
import { HSK3_WORDS, HSK3_GRAMMAR } from "./data/hsk3";
import WordCard from "./components/WordCard";
import VocabularyList from "./components/VocabularyList";
import Quiz from "./components/Quiz";
import GrammarSection from "./components/GrammarSection";
import { Book, GraduationCap, List, Layout, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type Tab = "flashcards" | "vocabulary" | "quiz" | "grammar";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("flashcards");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  const handleNext = () => {
    setCurrentWordIndex((prev) => (prev + 1) % HSK3_WORDS.length);
  };

  const handlePrev = () => {
    setCurrentWordIndex((prev) => (prev - 1 + HSK3_WORDS.length) % HSK3_WORDS.length);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "flashcards":
        return (
          <motion.div 
            key="flashcards"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <div className="text-center mb-12 space-y-2">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Flashcards</h1>
              <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">
                Word {currentWordIndex + 1} of {HSK3_WORDS.length}
              </p>
            </div>
            <WordCard 
              word={HSK3_WORDS[currentWordIndex]} 
              onNext={handleNext} 
              onPrev={handlePrev} 
            />
          </motion.div>
        );
      case "vocabulary":
        return (
          <motion.div 
            key="vocabulary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="py-12"
          >
            <div className="text-center mb-12 space-y-2">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Vocabulary List</h1>
              <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">
                Browse all 600 HSK3 words
              </p>
            </div>
            <VocabularyList words={HSK3_WORDS} />
          </motion.div>
        );
      case "quiz":
        return (
          <motion.div 
            key="quiz"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="py-12"
          >
            <div className="text-center mb-12 space-y-2">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Knowledge Quiz</h1>
              <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">
                Test your HSK3 vocabulary
              </p>
            </div>
            <Quiz words={[...HSK3_WORDS].sort(() => 0.5 - Math.random()).slice(0, 10)} />
          </motion.div>
        );
      case "grammar":
        return (
          <motion.div 
            key="grammar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="py-12"
          >
            <div className="text-center mb-12 space-y-2">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Grammar Guide</h1>
              <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">
                Master HSK3 sentence structures
              </p>
            </div>
            <GrammarSection grammarPoints={HSK3_GRAMMAR} />
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFB] text-gray-900 font-sans selection:bg-gray-900 selection:text-white">
      {/* Sidebar / Navigation */}
      <nav className="fixed left-0 top-0 h-full w-20 md:w-64 bg-white border-r border-gray-100 flex flex-col items-center md:items-start p-6 space-y-12 z-50">
        <div className="flex items-center space-x-3 px-2">
          <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
            <span className="text-white font-serif text-xl font-bold">汉</span>
          </div>
          <span className="hidden md:block text-xl font-bold tracking-tight">HSK3 Master</span>
        </div>

        <div className="flex-1 w-full space-y-2">
          <NavItem 
            icon={<Layout className="w-5 h-5" />} 
            label="Flashcards" 
            active={activeTab === "flashcards"} 
            onClick={() => setActiveTab("flashcards")} 
          />
          <NavItem 
            icon={<List className="w-5 h-5" />} 
            label="Vocabulary" 
            active={activeTab === "vocabulary"} 
            onClick={() => setActiveTab("vocabulary")} 
          />
          <NavItem 
            icon={<GraduationCap className="w-5 h-5" />} 
            label="Quiz" 
            active={activeTab === "quiz"} 
            onClick={() => setActiveTab("quiz")} 
          />
          <NavItem 
            icon={<Book className="w-5 h-5" />} 
            label="Grammar" 
            active={activeTab === "grammar"} 
            onClick={() => setActiveTab("grammar")} 
          />
        </div>

        <div className="hidden md:block p-6 bg-gray-50 rounded-3xl space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Progress</span>
            <span className="text-xs font-mono text-gray-900">12%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-[12%] bg-gray-900 rounded-full" />
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            Keep practicing daily to master HSK3!
          </p>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-20 md:pl-64 min-h-screen">
        <div className="max-w-6xl mx-auto px-8">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Nav Overlay (Optional but good for UX) */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-xl border border-gray-200 rounded-full px-6 py-3 shadow-2xl flex items-center space-x-8 z-50">
        <button onClick={() => setActiveTab("flashcards")} className={activeTab === "flashcards" ? "text-gray-900" : "text-gray-400"}><Layout className="w-6 h-6" /></button>
        <button onClick={() => setActiveTab("vocabulary")} className={activeTab === "vocabulary" ? "text-gray-900" : "text-gray-400"}><List className="w-6 h-6" /></button>
        <button onClick={() => setActiveTab("quiz")} className={activeTab === "quiz" ? "text-gray-900" : "text-gray-400"}><GraduationCap className="w-6 h-6" /></button>
        <button onClick={() => setActiveTab("grammar")} className={activeTab === "grammar" ? "text-gray-900" : "text-gray-400"}><Book className="w-6 h-6" /></button>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`
        w-full flex items-center space-x-4 px-4 py-3 rounded-2xl transition-all duration-200 group
        ${active ? 'bg-gray-900 text-white shadow-lg shadow-gray-200' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
      `}
    >
      <div className={`${active ? 'text-white' : 'text-gray-400 group-hover:text-gray-900'} transition-colors`}>
        {icon}
      </div>
      <span className="hidden md:block font-medium">{label}</span>
      {active && <ChevronRight className="hidden md:block ml-auto w-4 h-4 opacity-50" />}
    </button>
  );
}
