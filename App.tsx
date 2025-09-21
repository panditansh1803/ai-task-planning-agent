
import React, { useState, useCallback } from 'react';
import { GoalForm } from './components/GoalForm';
import { PlanDisplay } from './components/PlanDisplay';
import { HistoryPanel } from './components/HistoryPanel';
import { LoadingSpinner } from './components/LoadingSpinner';
import { generatePlan } from './services/geminiService';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Plan, HistoryEntry, GroundingChunk } from './types';

const App: React.FC = () => {
  const [currentPlan, setCurrentPlan] = useState<Plan | null>(null);
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [planHistory, setPlanHistory] = useLocalStorage<HistoryEntry[]>('planHistory', []);

  const handleGoalSubmit = useCallback(async (goal: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentPlan(null);
    setSources([]);

    try {
      const result = await generatePlan(goal);
      const newPlan: Plan = JSON.parse(result.planJson);
      
      setCurrentPlan(newPlan);
      setSources(result.sources);

      const newHistoryEntry: HistoryEntry = {
        id: new Date().toISOString(),
        goal: goal,
        plan: newPlan,
        sources: result.sources,
        timestamp: new Date().toLocaleString(),
      };
      setPlanHistory([newHistoryEntry, ...planHistory]);

    } catch (e) {
      console.error(e);
      setError('Failed to generate a plan. The model may be unable to fulfill this request. Please try a different goal.');
    } finally {
      setIsLoading(false);
    }
  }, [planHistory, setPlanHistory]);

  const handleSelectPlan = (entry: HistoryEntry) => {
    setCurrentPlan(entry.plan);
    setSources(entry.sources);
    setError(null);
  };

  const handleDeletePlan = (id: string) => {
    setPlanHistory(planHistory.filter(entry => entry.id !== id));
    if (currentPlan && planHistory.find(p => p.id === id)?.plan.title === currentPlan.title) {
        setCurrentPlan(null);
        setSources([]);
    }
  };
  
  const handleNewPlan = () => {
      setCurrentPlan(null);
      setSources([]);
      setError(null);
  }

  return (
    <div className="flex h-screen bg-slate-900 font-sans">
      <HistoryPanel 
        history={planHistory} 
        onSelectPlan={handleSelectPlan}
        onDeletePlan={handleDeletePlan}
        onNewPlan={handleNewPlan}
      />
      <main className="flex-1 flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="w-full max-w-4xl">
          <header className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              AI Task Planning Agent
            </h1>
            <p className="text-slate-400 mt-2">
              Enter your goal and let our AI create a detailed, actionable plan for you.
            </p>
          </header>
          
          <GoalForm onSubmit={handleGoalSubmit} isLoading={isLoading} />

          {isLoading && <LoadingSpinner />}

          {error && (
            <div className="mt-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {currentPlan && (
            <div className="mt-8">
              <PlanDisplay plan={currentPlan} sources={sources} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
