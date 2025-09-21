
import React, { useState } from 'react';

interface GoalFormProps {
  onSubmit: (goal: string) => void;
  isLoading: boolean;
}

export const GoalForm: React.FC<GoalFormProps> = ({ onSubmit, isLoading }) => {
  const [goal, setGoal] = useState<string>('');
  const [error, setError] = useState<string>('');

  const examples = [
    "Plan a 5-day trip to Kyoto, Japan focusing on temples and traditional food.",
    "Create a weekend itinerary for a relaxing getaway in the Swiss Alps.",
    "Outline a 7-day family vacation in Orlando, Florida with a mix of theme parks and nature.",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goal.trim() === '') {
      setError('Please enter a goal.');
      return;
    }
    setError('');
    onSubmit(goal);
  };
  
  const handleExampleClick = (example: string) => {
    setGoal(example);
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-slate-700">
      <form onSubmit={handleSubmit}>
        <textarea
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Plan a 3-day trip to Jaipur with cultural highlights and good food"
          className="w-full p-4 bg-slate-900/70 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-slate-200 placeholder-slate-500 resize-none"
          rows={3}
          disabled={isLoading}
        />
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
        >
          {isLoading ? 'Generating Plan...' : 'Create Plan'}
        </button>
      </form>
      <div className="mt-4 text-sm text-slate-400">
        <p className="font-semibold mb-2">Or try an example:</p>
        <div className="flex flex-wrap gap-2">
            {examples.map((ex, index) => (
                <button 
                  key={index}
                  onClick={() => handleExampleClick(ex)}
                  disabled={isLoading}
                  className="bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs px-3 py-1 rounded-full transition-colors duration-200 disabled:opacity-50"
                >
                    {ex.split(" ")[2]} Trip
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};
