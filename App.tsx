import React, { useState } from 'react';
import { InputSection } from './components/InputSection';
import { ScriptOutput } from './components/ScriptOutput';
import { INITIAL_CONTEXT } from './constants';
import { generateScript } from './services/geminiService';
import { ScriptResponse, GenerationStatus } from './types';
import { Clapperboard } from 'lucide-react';

const App: React.FC = () => {
  const [inputData, setInputData] = useState<string>(INITIAL_CONTEXT);
  const [script, setScript] = useState<ScriptResponse | null>(null);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleGenerate = async () => {
    if (!inputData.trim()) return;

    setStatus(GenerationStatus.THINKING);
    setError(undefined);

    try {
      const result = await generateScript(inputData);
      setScript(result);
      setStatus(GenerationStatus.COMPLETE);
    } catch (err: any) {
      console.error(err);
      setStatus(GenerationStatus.ERROR);
      setError("Failed to generate script. Please check your API key and try again.");
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-gray-200 selection:bg-brand-500/30">
      <nav className="border-b border-dark-700 bg-dark-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-600 p-2 rounded-lg transform -rotate-6 shadow-lg shadow-brand-500/20">
              <Clapperboard className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              ViralScript AI
            </h1>
          </div>
          <div className="flex items-center gap-4">
             {/* Optional: Add user profile or settings here */}
             <span className="text-xs font-mono text-dark-700 border border-dark-700 px-2 py-1 rounded">
               v1.0.0
             </span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-4rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full pb-8">
          
          {/* Left Panel: Input */}
          <div className="lg:col-span-5 h-full overflow-hidden">
            <InputSection 
              inputData={inputData}
              setInputData={setInputData}
              status={status}
              onGenerate={handleGenerate}
              error={error}
            />
          </div>

          {/* Right Panel: Output */}
          <div className="lg:col-span-7 h-full overflow-hidden">
             <ScriptOutput script={script} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;