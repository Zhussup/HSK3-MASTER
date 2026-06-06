import { GrammarPoint } from "../types";
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface GrammarSectionProps {
  grammarPoints: GrammarPoint[];
}

export default function GrammarSection({ grammarPoints }: GrammarSectionProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <BookOpen className="w-8 h-8 text-gray-900" />
        <h2 className="text-3xl font-bold text-gray-900">HSK3 Grammar</h2>
      </div>

      <div className="space-y-4">
        {grammarPoints.map((point) => (
          <div 
            key={point.id} 
            className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <button 
              onClick={() => toggleExpand(point.id)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="text-xl font-sans font-semibold text-gray-900">{point.title}</span>
              {expandedId === point.id ? <ChevronUp className="w-6 h-6 text-gray-400" /> : <ChevronDown className="w-6 h-6 text-gray-400" />}
            </button>

            <AnimatePresence>
              {expandedId === point.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6 space-y-6"
                >
                  <div className="h-px bg-gray-100 w-full" />
                  <p className="text-gray-600 leading-relaxed">{point.explanation}</p>
                  
                  <div className="space-y-4">
                    <h4 className="text-sm uppercase tracking-widest text-gray-400 font-mono">Examples:</h4>
                    <div className="grid grid-cols-1 gap-4">
                      {point.examples.map((example, idx) => (
                        <div key={idx} className="p-4 bg-gray-50 rounded-2xl space-y-2">
                          <p className="text-xl font-serif text-gray-900">{example.chinese}</p>
                          <p className="text-sm font-mono text-gray-500">{example.pinyin}</p>
                          <p className="text-sm italic text-gray-600">{example.english}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
