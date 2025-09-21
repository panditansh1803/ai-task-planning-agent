
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  const messages = [
    "Consulting with expert digital nomads...",
    "Analyzing maps and weather patterns...",
    "Finding hidden gems and local favorites...",
    "Crafting your personalized itinerary...",
    "Just a moment, your adventure is brewing...",
  ];
  
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 3000);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mt-8 flex flex-col items-center justify-center p-4 text-center">
      <div className="w-12 h-12 border-4 border-t-purple-500 border-r-purple-500 border-b-purple-500/30 border-l-purple-500/30 rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-300 font-semibold">{message}</p>
    </div>
  );
};
