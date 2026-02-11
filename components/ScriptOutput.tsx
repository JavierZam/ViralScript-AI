import React from 'react';
import { Clock, Eye, MessageSquare, Music, Mic, Copy, Check } from 'lucide-react';
import { ScriptResponse, ScriptSection } from '../types';

interface ScriptOutputProps {
  script: ScriptResponse | null;
}

export const ScriptOutput: React.FC<ScriptOutputProps> = ({ script }) => {
  const [copied, setCopied] = React.useState(false);

  if (!script) {
    return (
      <div className="bg-dark-800 rounded-xl p-8 shadow-xl border border-dark-700 h-full flex flex-col items-center justify-center text-center opacity-60">
        <div className="w-20 h-20 bg-dark-700 rounded-full flex items-center justify-center mb-6">
          <MessageSquare className="w-10 h-10 text-gray-500" />
        </div>
        <h3 className="text-xl font-semibold text-gray-300 mb-2">Ready to Create</h3>
        <p className="text-gray-500 max-w-sm">
          Enter your data on the left and hit generate to see your viral video script appear here.
        </p>
      </div>
    );
  }

  const handleCopy = () => {
    const text = script.sections.map(s => 
      `[${s.time}]\nVISUAL: ${s.visual}\nTEXT: ${s.overlay}\nVO: ${s.vo}`
    ).join('\n\n');
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-dark-800 rounded-xl shadow-xl border border-dark-700 h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-dark-700 bg-dark-800/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h2 className="text-2xl font-bold text-white leading-tight">{script.title}</h2>
            <div className="flex items-center gap-2 mt-2 text-brand-400 text-sm font-mono">
              <Clock className="w-4 h-4" />
              <span>Est. Duration: {script.estimatedDuration}</span>
            </div>
          </div>
          <button 
            onClick={handleCopy}
            className="p-2 hover:bg-dark-700 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Copy to Clipboard"
          >
            {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Script Body */}
      <div className="overflow-y-auto flex-1 p-6 space-y-6">
        {script.sections.map((section, idx) => (
          <ScriptCard key={idx} section={section} index={idx} />
        ))}
        
        {/* End Spacer */}
        <div className="h-10"></div>
      </div>
    </div>
  );
};

const ScriptCard: React.FC<{ section: ScriptSection; index: number }> = ({ section, index }) => {
  return (
    <div className="bg-dark-900/50 border border-dark-700 rounded-xl p-5 hover:border-brand-500/30 transition-colors group">
      <div className="flex items-center justify-between mb-4">
        <span className="bg-brand-900 text-brand-300 text-xs font-bold px-2 py-1 rounded font-mono">
          {section.time}
        </span>
        <span className="text-xs text-dark-700 group-hover:text-dark-600 transition-colors font-mono">
          #{index + 1}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Visuals Column */}
        <div className="space-y-4">
          <div className="flex gap-3">
            <Eye className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-wider text-purple-400/80 font-bold mb-1">Visual</p>
              <p className="text-sm text-gray-300 leading-relaxed">{section.visual}</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <MessageSquare className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-wider text-yellow-400/80 font-bold mb-1">Overlay</p>
              <p className="text-sm text-gray-300 font-mono bg-black/20 px-2 py-1 rounded inline-block">
                {section.overlay}
              </p>
            </div>
          </div>
        </div>

        {/* Audio Column */}
        <div className="space-y-4">
           <div className="flex gap-3">
            <Music className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-wider text-pink-400/80 font-bold mb-1">SFX</p>
              <p className="text-sm text-gray-300 italic">{section.sfx}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Mic className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-wider text-brand-400/80 font-bold mb-1">Voice Over</p>
              <p className="text-lg text-white font-medium leading-relaxed">
                "{section.vo}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};