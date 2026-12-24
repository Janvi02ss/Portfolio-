import React, { useState, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';

interface QuoteTab {
  id: string;
  label: string;
  renderQuote: () => React.ReactNode;
}

const QUOTE_TABS: QuoteTab[] = [
  {
    id: 'research',
    label: 'Research',
    renderQuote: () => (
      <>
        &ldquo;100 tabs open. Each one has a purpose.{' '}
        <span className="italic text-[#AD2A60]">Probably</span>.&rdquo;
      </>
    ),
  },
  {
    id: 'wireframes',
    label: 'Wireframes',
    renderQuote: () => (
      <>
        &ldquo;<span className="italic text-[#AD2A60]">Ctrl+Z</span> is a part of my process.&rdquo;
      </>
    ),
  },
  {
    id: 'more',
    label: '+97 more',
    renderQuote: () => (
      <>
        &ldquo;My browser is tired. My curiosity{' '}
        <span className="italic text-[#AD2A60]">isn&apos;t</span>.&rdquo;
      </>
    ),
  },
];

const ROTATION_MS = 3500;

export const BrowserQuoteCard: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReduced(e.matches);
      if (e.matches) {
        setIsPaused(true);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReduced) return;

    let fadeTimer: number | null = null;
    const interval = window.setInterval(() => {
      setIsFading(true);
      fadeTimer = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % QUOTE_TABS.length);
        setIsFading(false);
      }, 220);
    }, ROTATION_MS);

    return () => {
      window.clearInterval(interval);
      if (fadeTimer !== null) window.clearTimeout(fadeTimer);
    };
  }, [isPaused, prefersReduced]);

  const handleTabClick = (idx: number) => {
    setIsPaused(true);
    if (idx === activeIndex) return;
    if (prefersReduced) {
      setActiveIndex(idx);
      return;
    }
    setIsFading(true);
    window.setTimeout(() => {
      setActiveIndex(idx);
      setIsFading(false);
    }, 150);
  };

  const togglePlayPause = () => {
    setIsPaused((prev) => !prev);
  };

  const activeTab = QUOTE_TABS[activeIndex];

  return (
    <div
      className="w-full max-w-[26.5rem] rounded-[12px] overflow-hidden border border-[#5A1E3C]/20 bg-[#5A1E3C] shadow-[0_6px_18px_-12px_rgba(90,30,60,0.28)]"
      aria-label="Design browser tabs quote card"
    >
      {/* Browser Bar: Dots, Tabs & Pause/Play Control */}
      <div className="bg-[#5A1E3C] px-2.5 sm:px-3 pt-2.5 pb-0 flex items-end justify-between gap-2">
        <div className="flex items-end gap-2 min-w-0 flex-1">
          {/* Three Window Dots */}
          <div className="flex items-center gap-1.5 pb-2.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF8FB1]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFC2D4]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFE3EC]" />
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Designer notes"
            className="flex items-end gap-1 min-w-0 overflow-hidden"
          >
            {QUOTE_TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`quote-panel-${tab.id}`}
                  onClick={() => handleTabClick(idx)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-t-[7px] text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FB1] ${
                    isActive
                      ? 'bg-[#FFFAFC] text-[#5A1E3C]'
                      : 'bg-[#7D3558] text-[#FFEAF1] hover:bg-[#8E3F66]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Small Pause / Play Button */}
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPaused ? 'Play automatic tab rotation' : 'Pause automatic tab rotation'}
          title={isPaused ? 'Play' : 'Pause'}
          className="mb-1.5 w-6 h-6 rounded-md bg-[#7D3558] hover:bg-[#914168] text-[#FFEAF1] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8FB1]"
        >
          {isPaused ? (
            <Play className="w-3 h-3 fill-current ml-px" />
          ) : (
            <Pause className="w-3 h-3 fill-current" />
          )}
        </button>
      </div>

      {/* Fixed-Height Quote Box */}
      <div
        id={`quote-panel-${activeTab.id}`}
        role="tabpanel"
        className="bg-[#FFFAFC] px-4 sm:px-5 h-[88px] sm:h-[92px] flex items-center justify-center text-center"
      >
        <p
          className={`font-instrument-serif text-[1.22rem] sm:text-[1.42rem] leading-[1.28] text-[#5A1E3C] text-balance transition-opacity duration-300 ease-out ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {activeTab.renderQuote()}
        </p>
      </div>
    </div>
  );
};

export default BrowserQuoteCard;
