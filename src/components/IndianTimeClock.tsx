import React, { useState, useEffect } from 'react';
import { MapPin, Clock } from 'lucide-react';

interface IndianTimeClockProps {
  variant?: 'hero' | 'footer';
}

export const IndianTimeClock: React.FC<IndianTimeClockProps> = ({ variant = 'hero' }) => {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('');
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-medium">
        <MapPin className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
        <span>India (IST)</span>
        {istTime && (
          <>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="tabular-nums font-semibold text-slate-800 dark:text-slate-100">
              {istTime}
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-300">
      <span className="inline-flex items-center gap-1.5">
        <MapPin className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
        <span>India</span>
      </span>
      <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1.5 tabular-nums">
        <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
        <span>{istTime ? `${istTime} IST` : 'IST'}</span>
      </span>
    </div>
  );
};

export default IndianTimeClock;
