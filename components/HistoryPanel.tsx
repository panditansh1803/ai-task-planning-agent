
import React from 'react';
import type { HistoryEntry } from '../types';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface HistoryPanelProps {
  history: HistoryEntry[];
  onSelectPlan: (entry: HistoryEntry) => void;
  onDeletePlan: (id: string) => void;
  onNewPlan: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelectPlan, onDeletePlan, onNewPlan }) => {
  return (
    <aside className="w-64 bg-slate-950/70 backdrop-blur-md border-r border-slate-800 flex flex-col h-full shadow-2xl">
      <div className="p-4 border-b border-slate-800 flex justify-between items-center">
        <h2 className="text-lg font-bold text-white">Plan History</h2>
        <button 
          onClick={onNewPlan}
          className="p-2 rounded-md hover:bg-slate-700 transition-colors"
          title="New Plan"
        >
          <PlusIcon className="w-5 h-5 text-slate-300" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {history.length === 0 ? (
          <p className="text-slate-500 text-sm p-4 text-center">No plans generated yet.</p>
        ) : (
          <ul>
            {history.map((entry) => (
              <li key={entry.id} className="border-b border-slate-800">
                <div 
                  className="group flex justify-between items-start p-3 hover:bg-slate-800 cursor-pointer transition-colors duration-200"
                  onClick={() => onSelectPlan(entry)}
                >
                  <div className="flex-1 overflow-hidden">
                      <p className="text-sm font-semibold text-slate-200 truncate">{entry.plan.title}</p>
                      <p className="text-xs text-slate-400 truncate">{entry.goal}</p>
                      <p className="text-xs text-slate-500 mt-1">{entry.timestamp}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePlan(entry.id);
                    }}
                    className="ml-2 p-1.5 rounded-md text-slate-500 hover:bg-red-900/50 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete Plan"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};
