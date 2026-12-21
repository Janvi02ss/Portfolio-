import React, { useState, useEffect } from 'react';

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
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('');
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center gap-2 text-xs text-[#5A4F52] dark:text-[#CFC3C7]">
        <span>India (IST)</span>
        {istTime && (
          <>
            <span className="text-[#D4BFC6] dark:text-[#4A3B40]" aria-hidden="true">·</span>
            <span className="tabular-nums text-[#1E1A1B] dark:text-[#F6EFF1] font-medium">
              {istTime}
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 text-xs text-[#5A4F52] dark:text-[#CFC3C7]">
      <span>India</span>
      <span className="text-[#D4BFC6] dark:text-[#4A3B40]" aria-hidden="true">·</span>
      <span className="tabular-nums">
        {istTime ? `${istTime} IST` : 'IST'}
      </span>
    </div>
  );
};

export default IndianTimeClock;
