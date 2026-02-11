import React from 'react';
import { Sparkles, Video, AlertCircle } from 'lucide-react';
import { GenerationStatus } from '../types';

interface InputSectionProps {
  inputData: string;
  setInputData: (data: string) => void;
  status: GenerationStatus;
  onGenerate: () => void;
  error?: string;
}

export const InputSection: React.FC<InputSectionProps> = ({
  inputData,
  setInputData,
  status,
  onGenerate,
  error
}) => {
  const isGenerating = status === GenerationStatus.THINKING || status === GenerationStatus.GENERATING;

  return (
    <div className="bg-dark-800 rounded-xl p-6 shadow-xl border border-dark-700 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-brand-900/50 rounded-lg">
          <Video className="w-6 h-6 text-brand-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Input Data & Facts</h2>
          <p className="text-sm text-gray-400">Paste your raw research here.</p>
        </div>
      </div>

      <textarea
        className="flex-1 w-full bg-dark-900 text-gray-200 border border-dark-700 rounded-lg p-4 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none mb-4"
        value={inputData}
        onChange={(e) => setInputData(e.target.value)}
        placeholder="Paste your facts, rankings, or story points here..."
        disabled={isGenerating}
      />

      {error && (
        <div className="mb-4 p-3 bg-red-900/30 border border-red-800 rounded-lg flex items-center gap-2 text-red-200 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        onClick={onGenerate}
        disabled={isGenerating || !inputData.trim()}
        className={`
          w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all
          ${isGenerating 
            ? 'bg-brand-900 text-brand-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white shadow-lg hover:shadow-brand-500/25'}
        `}
      >
        {isGenerating ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>{status === GenerationStatus.THINKING ? 'AI is Thinking...' : 'Drafting Script...'}</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Generate Viral Script</span>
          </>
        )}
      </button>
      
      <p className="text-xs text-center text-gray-500 mt-3">
        Powered by Gemini 3 Pro • Optimized for TikTok & Reels
      </p>
    </div>
  );
};