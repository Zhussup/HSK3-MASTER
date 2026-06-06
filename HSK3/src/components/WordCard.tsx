import { useState } from "react";
import { Word } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, ChevronRight, ChevronLeft } from "lucide-react";

interface WordCardProps {
  word: Word;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function WordCard({ word, onNext, onPrev }: WordCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => setIsFlipped(!isFlipped);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-4 space-y-6">
      <div 
        className="relative w-full aspect-[4/3] cursor-pointer perspective-1000"
        onClick={handleFlip}
      >
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            <motion.div
              key="front"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-white border-2 border-gray-200 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center"
            >
              <span className="text-8xl font-serif text-gray-900 mb-4">{word.character}</span>
              <span className="text-2xl text-gray-500 font-mono">{word.pinyin}</span>
              <div className="absolute bottom-6 right-6 text-gray-300 text-sm uppercase tracking-widest font-mono">
                Tap to reveal
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gray-900 border-2 border-gray-800 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center text-white"
            >
              <span className="text-4xl font-sans font-light mb-6">{word.meaning}</span>
              {word.example && (
                <div className="space-y-2 max-w-xs">
                  <p className="text-lg font-serif text-gray-300">{word.example}</p>
                  <p className="text-sm font-mono text-gray-500">{word.examplePinyin}</p>
                  <p className="text-sm italic text-gray-400">{word.exampleMeaning}</p>
                </div>
              )}
              <div className="absolute bottom-6 left-6 text-gray-600 text-sm uppercase tracking-widest font-mono">
                Tap to hide
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center space-x-8">
        <button 
          onClick={(e) => { e.stopPropagation(); onPrev?.(); setIsFlipped(false); }}
          className="p-4 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <button 
          className="p-4 rounded-full bg-gray-900 hover:bg-black transition-colors"
          onClick={() => {
            const utterance = new SpeechSynthesisUtterance(word.character);
            utterance.lang = 'zh-CN';
            window.speechSynthesis.speak(utterance);
          }}
        >
          <Volume2 className="w-6 h-6 text-white" />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onNext?.(); setIsFlipped(false); }}
          className="p-4 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-gray-600" />
        </button>
      </div>
    </div>
  );
}
