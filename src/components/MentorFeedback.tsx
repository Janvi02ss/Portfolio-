import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface FeedbackItem {
  id: string;
  paragraphs: string[];
  badgeImage: string;
  badgeAlt: string;
}

const FEEDBACK_ITEMS: FeedbackItem[] = [
  {
    id: 'amreen-memon',
    paragraphs: [
      'Janvi, as you complete your tenure with Feliks, we just want to say a big thank you for all your efforts and for being a part of the team 🫶🏻',
      'This isn’t really a goodbye because we know you’ll be coming back after your studies! 😄 Until then, focus on your studies, enjoy this new phase, and keep learning and growing.',
      'We’ll definitely miss having you around, but we’ll be waiting to have you back at Feliks 💛',
      'All the best, Janvi! See you soon! ✨',
    ],
    badgeImage: '/assets/aistudio/Feedback_1_85b5dafd.jpeg',
    badgeAlt: 'Amreen (Ammu) Memon LinkedIn profile card',
  },
  {
    id: 'kaushik-jethva',
    paragraphs: [
      'It was truly great working with you @J..',
      'You’ve been one of the most talented and hardworking interns we’ve had, and it’s been wonderful seeing your growth during your time with us.',
      'As Gwen Stacy says, “I know it feels like we’re saying goodbye, but we will carry a piece of each other into everything that we do next, to remind us of who we are, and of who we’re meant to be.”',
      'All the very best for whatever comes next. Keep learning, keep growing, and keep doing great things.',
      'And remember, we’ll always be here for you ✨',
    ],
    badgeImage: '/assets/aistudio/Feedback_2_aa0bbb2d.jpeg',
    badgeAlt: 'Kaushik Jethva, Co-Founder & CBO, Feliks Marketing LinkedIn profile card',
  },
];

export const MentorFeedback: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  // Smoothly slide between the 2 cards only (no repetition / no cloning)
  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goTo = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    if (delta < -48 && activeIndex < FEEDBACK_ITEMS.length - 1) {
      setActiveIndex(activeIndex + 1);
    } else if (delta > 48 && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
    touchStartXRef.current = null;
  };

  return (
    <section
      aria-labelledby="mentor-feedback-heading"
      className="py-14 sm:py-16 feedback-dotted-bg border-b border-[#E8DCE0] dark:border-[#2E2528] relative overflow-x-clip transition-colors duration-300"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Centred Editorial Heading */}
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 mb-8 sm:mb-9 text-center">
        <h2
          id="mentor-feedback-heading"
          className="font-dm-serif font-normal text-[1.25rem] sm:text-[1.45rem] md:text-[1.85rem] lg:text-[2.1rem] text-[#1E1A1B] dark:text-[#F6EFF1] leading-[1.25] tracking-[-0.01em] sm:whitespace-nowrap"
        >
          A Few Words From The People Who Shaped The Journey
        </h2>
      </div>

      {/* Compact Two-Card Sliding Stage (Zero Repetition, Natural Card Height) */}
      <div className="w-full max-w-lg mx-auto px-5 sm:px-6">
        <div
          className="overflow-hidden py-1.5"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            className="flex items-start transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          >
            {FEEDBACK_ITEMS.map((item) => (
              <div key={item.id} className="w-full shrink-0 px-1">
                <article className="rounded-xl bg-white dark:bg-[#1B1618] border border-[#EAE0E3] dark:border-[#33272B] p-5 sm:p-6 shadow-[0_12px_30px_-22px_rgba(74,29,51,0.2)] dark:shadow-[0_16px_38px_-24px_rgba(0,0,0,0.65)]">
                  {/* Opening Quote Mark */}
                  <span
                    aria-hidden="true"
                    className="block font-playfair text-3xl sm:text-4xl leading-[0.7] text-[#9F475C]/75 dark:text-[#E3A2B1]/75 select-none mb-2 -ml-0.5"
                  >
                    “
                  </span>

                  {/* Feedback Quote Body */}
                  <div className="space-y-2.5 text-[13px] sm:text-[13.5px] text-[#2F282B] dark:text-[#E5DCE0] leading-[1.6]">
                    {item.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {/* Closing Quote Mark */}
                  <span
                    aria-hidden="true"
                    className="block text-right font-playfair text-3xl sm:text-4xl leading-[0.5] text-[#9F475C]/75 dark:text-[#E3A2B1]/75 select-none mt-3 -mr-0.5"
                  >
                    ”
                  </span>

                  {/* Subtle Divider + Compact Provided Attribution Image */}
                  <div className="mt-4 pt-3.5 border-t border-[#EEE5E8] dark:border-[#2E2528]">
                    <div className="w-full max-w-[260px] sm:max-w-[285px] overflow-hidden rounded-lg border border-[#ECE4E7] dark:border-[#352A2E] bg-white">
                      <img
                        src={item.badgeImage}
                        alt={item.badgeAlt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block object-contain"
                      />
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Slide Controls & Dot Indicators */}
        <div className="mt-4 flex items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => goTo(activeIndex === 0 ? 1 : 0)}
            aria-label="Previous feedback"
            className="min-w-[34px] min-h-[34px] rounded-full bg-white dark:bg-[#1B1618] border border-[#E5D7DC] dark:border-[#33272B] hover:border-[#9F475C] dark:hover:border-[#E3A2B1] text-[#5A4F52] dark:text-[#CFC3C7] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-1.5">
            {FEEDBACK_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Show feedback ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#9F475C] dark:bg-[#E3A2B1]'
                    : 'w-1.5 bg-[#D8C5CB] dark:bg-[#43353A] hover:bg-[#9F475C]/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIndex === 0 ? 1 : 0)}
            aria-label="Next feedback"
            className="min-w-[34px] min-h-[34px] rounded-full bg-white dark:bg-[#1B1618] border border-[#E5D7DC] dark:border-[#33272B] hover:border-[#9F475C] dark:hover:border-[#E3A2B1] text-[#5A4F52] dark:text-[#CFC3C7] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MentorFeedback;
