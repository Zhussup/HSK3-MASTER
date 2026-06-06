import { useState, useEffect } from "react";
import { Word } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, XCircle, RefreshCcw, Trophy } from "lucide-react";

interface QuizProps {
  words: Word[];
}

export default function Quiz({ words }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [options, setOptions] = useState<Word[]>([]);

  const generateOptions = (correctWord: Word) => {
    const otherWords = words.filter(w => w.id !== correctWord.id);
    const shuffledOthers = [...otherWords].sort(() => 0.5 - Math.random());
    const selectedOthers = shuffledOthers.slice(0, 3);
    const allOptions = [...selectedOthers, correctWord].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
  };

  useEffect(() => {
    if (words.length > 0) {
      generateOptions(words[currentQuestionIndex]);
    }
  }, [currentQuestionIndex, words]);

  const handleOptionClick = (optionId: number) => {
    if (selectedOption !== null) return;

    setSelectedOption(optionId);
    const correct = optionId === words[currentQuestionIndex].id;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      if (currentQuestionIndex < words.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center p-12 bg-white border-2 border-gray-100 rounded-3xl shadow-xl text-center space-y-8 max-w-md mx-auto"
      >
        <Trophy className="w-20 h-20 text-yellow-500" />
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-gray-900">Quiz Complete!</h2>
          <p className="text-gray-500 font-mono">You scored {score} out of {words.length}</p>
        </div>
        <button 
          onClick={resetQuiz}
          className="flex items-center space-x-2 px-8 py-4 bg-gray-900 text-white rounded-2xl hover:bg-black transition-all shadow-lg hover:shadow-xl"
        >
          <RefreshCcw className="w-5 h-5" />
          <span>Try Again</span>
        </button>
      </motion.div>
    );
  }

  const currentWord = words[currentQuestionIndex];

  return (
    <div className="w-full max-w-2xl mx-auto p-6 space-y-12">
      <div className="flex items-center justify-between px-4">
        <span className="text-sm font-mono text-gray-400 uppercase tracking-widest">Question {currentQuestionIndex + 1} / {words.length}</span>
        <div className="h-2 w-32 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gray-900"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestionIndex + 1) / words.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="text-center space-y-4">
        <h2 className="text-sm uppercase tracking-widest text-gray-400 font-mono">What is the meaning of:</h2>
        <div className="text-8xl font-serif text-gray-900">{currentWord.character}</div>
        <p className="text-xl text-gray-500 font-mono">{currentWord.pinyin}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option) => (
          <button
            key={option.id}
            disabled={selectedOption !== null}
            onClick={() => handleOptionClick(option.id)}
            className={`
              relative p-6 text-left rounded-2xl border-2 transition-all duration-200 group
              ${selectedOption === null ? 'bg-white border-gray-100 hover:border-gray-900 hover:shadow-md' : ''}
              ${selectedOption === option.id && isCorrect ? 'bg-green-50 border-green-500 text-green-900' : ''}
              ${selectedOption === option.id && !isCorrect ? 'bg-red-50 border-red-500 text-red-900' : ''}
              ${selectedOption !== null && option.id === currentWord.id && !isCorrect ? 'bg-green-50 border-green-500 text-green-900' : ''}
              ${selectedOption !== null && option.id !== currentWord.id && selectedOption !== option.id ? 'opacity-50 border-gray-100' : ''}
            `}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-sans font-medium">{option.meaning}</span>
              <AnimatePresence>
                {selectedOption === option.id && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-500" />
                    )}
                  </motion.div>
                )}
                {selectedOption !== null && option.id === currentWord.id && !isCorrect && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
