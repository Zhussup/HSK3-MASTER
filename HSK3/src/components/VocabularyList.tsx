import { useState } from "react";
import { Word } from "../types";
import { Search, Volume2 } from "lucide-react";

interface VocabularyListProps {
  words: Word[];
}

export default function VocabularyList({ words }: VocabularyListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredWords = words.filter(word => 
    word.character.includes(searchTerm) || 
    word.pinyin.toLowerCase().includes(searchTerm.toLowerCase()) || 
    word.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-8">
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors" />
        <input 
          type="text" 
          placeholder="Search characters, pinyin, or meaning..." 
          className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-100 rounded-2xl focus:outline-none focus:border-gray-900 transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredWords.map(word => (
          <div 
            key={word.id} 
            className="group flex items-center justify-between p-6 bg-white border border-gray-100 rounded-2xl hover:border-gray-900 hover:shadow-md transition-all"
          >
            <div className="flex items-center space-x-6">
              <span className="text-4xl font-serif text-gray-900">{word.character}</span>
              <div className="flex flex-col">
                <span className="text-sm font-mono text-gray-400">{word.pinyin}</span>
                <span className="text-lg font-sans text-gray-700">{word.meaning}</span>
              </div>
            </div>
            <button 
              onClick={() => speak(word.character)}
              className="p-3 rounded-xl bg-gray-50 text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      {filteredWords.length === 0 && (
        <div className="text-center py-20 text-gray-400 font-mono">
          No words found matching your search.
        </div>
      )}
    </div>
  );
}
