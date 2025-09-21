import React from 'react';
import type { Plan, Day, Activity, GroundingChunk } from '../types';
import { ClockIcon } from './icons/ClockIcon';
import { MapPinIcon } from './icons/MapPinIcon';
import { SunIcon } from './icons/SunIcon';

interface PlanDisplayProps {
  plan: Plan;
  sources: GroundingChunk[];
}

const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 flex flex-col items-center">
      <ClockIcon className="w-5 h-5 text-purple-400 mt-1" />
      <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
    </div>
    <div className="flex-1 pb-4 border-l border-slate-700 pl-4 relative">
        <div className="absolute -left-[7px] top-1 h-3 w-3 bg-slate-700 rounded-full border-2 border-slate-800"></div>
        <h4 className="font-semibold text-slate-100">{activity.description}</h4>
        {activity.details && <p className="text-slate-400 text-sm mt-1">{activity.details}</p>}
    </div>
  </div>
);

const DayCard: React.FC<{ day: Day }> = ({ day }) => (
  <div className="bg-slate-800/60 p-6 rounded-lg border border-slate-700">
    <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4">Day {day.day}: {day.title}</h3>
    <div className="flex items-center space-x-2 text-slate-400 mb-6">
      <SunIcon className="w-5 h-5" />
      <span>{day.weather}</span>
    </div>
    <div className="space-y-4">
      {day.activities && day.activities.map((activity, index) => (
        <ActivityCard key={index} activity={activity} />
      ))}
    </div>
  </div>
);

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, sources }) => {
  return (
    <div className="animate-fade-in bg-slate-900/50 p-4 sm:p-8 rounded-xl shadow-2xl border border-slate-800">
      <header className="mb-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">{plan.title}</h2>
        <div className="flex items-center justify-center space-x-4 text-slate-400">
            <div className="flex items-center space-x-2">
                <MapPinIcon className="w-5 h-5" />
                <span>{plan.location}</span>
            </div>
            <span>&bull;</span>
            <div className="flex items-center space-x-2">
                <span>{plan.duration}</span>
            </div>
        </div>
        <p className="text-slate-300 mt-4 max-w-2xl mx-auto">{plan.summary}</p>
      </header>

      <div className="space-y-8">
        {plan.dailyPlan && plan.dailyPlan.map((day, index) => (
          <DayCard key={index} day={day} />
        ))}
      </div>

      {sources && sources.length > 0 && (
        <div className="mt-12 pt-6 border-t border-slate-700">
            <h3 className="text-lg font-semibold text-slate-300 mb-3">Sources</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
                {sources.map((source, index) => (
                    <li key={index}>
                        <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 hover:underline transition-colors">
                            {source.web.title || source.web.uri}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
      )}
    </div>
  );
};