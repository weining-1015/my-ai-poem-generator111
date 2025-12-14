import React, { useState } from 'react';
import { generatePoem } from './services/geminiService';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { PoemDisplay } from './components/PoemDisplay';
import { Header } from './components/Header';
import { LucideSparkles, LucideLoader2 } from 'lucide-react';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [poem, setPoem] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setPoem(null);

    try {
      const generatedPoem = await generatePoem(topic);
      setPoem(generatedPoem);
    } catch (err) {
      setError('Failed to generate poem. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleGenerate();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      <div className="w-full max-w-2xl space-y-8">
        <Header 
          title="My AI Poem Generator" 
          subtitle="Turn your thoughts into beautiful verse with the power of Gemini AI." 
        />

        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/50 space-y-6">
          <div className="space-y-2">
            <label htmlFor="topic" className="block text-sm font-medium text-slate-700 ml-1">
              What should the poem be about?
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g., A rainy day in Tokyo..."
                disabled={loading}
              />
              <Button 
                onClick={handleGenerate} 
                disabled={loading || !topic.trim()}
                className="w-full sm:w-auto min-w-[140px]"
              >
                {loading ? (
                  <>
                    <LucideLoader2 className="w-4 h-4 mr-2 animate-spin" />
                    Writing...
                  </>
                ) : (
                  <>
                    <LucideSparkles className="w-4 h-4 mr-2" />
                    Generate
                  </>
                )}
              </Button>
            </div>
          </div>
          
          {error && (
             <div className="p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl text-sm flex items-center">
               <span>{error}</span>
             </div>
          )}
        </div>

        {poem && <PoemDisplay poem={poem} />}
        
        {!poem && !loading && !error && (
          <div className="text-center text-slate-400 text-sm mt-12 italic opacity-60">
            "Poetry is the rhythmical creation of beauty in words." — Edgar Allan Poe
          </div>
        )}
      </div>
    </div>
  );
};

export default App;