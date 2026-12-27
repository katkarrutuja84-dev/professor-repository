import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { JOURNEY_ITEMS } from '../data/defaultPortfolio';
import { JourneyCategory } from '../types/portfolio';

const FILTERS: Array<'All' | JourneyCategory> = [
  'All',
  'Qualifications',
  'Teaching',
  'Milestones',
  'Development',
];

export default function AcademicJourneySection() {
  const [selected, setSelected] = useState<'All' | JourneyCategory>('All');

  const visibleItems =
    selected === 'All'
      ? JOURNEY_ITEMS
      : JOURNEY_ITEMS.filter((item) => item.category === selected);

  return (
    <section
      id="journey"
      className="py-20 lg:py-28 bg-[#F1EFE9]/65 dark:bg-[#0B192C]/55 border-b border-[#E4DFD4] dark:border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
            Academic Journey
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.12] text-[#0B192C] dark:text-[#F5F2EA]">
            Every Journey of Knowledge Begins With a Passion to Learn.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4A596C] dark:text-[#A9B8CA] max-w-2xl">
            An editable academic timeline structured for verified qualifications, teaching milestones,
            institutional leadership, and continuous faculty development. No unverified dates are assumed.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div
          className="mt-10 flex flex-wrap items-center gap-1.5 border-b border-[#D4CEC0] dark:border-[#1E3452] pb-5"
          role="tablist"
          aria-label="Filter academic timeline"
        >
          {FILTERS.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={`rounded-md px-4 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0B192C] dark:bg-[#D4B475] text-[#F8F6F1] dark:text-[#081322]'
                    : 'text-[#3E4C5E] dark:text-[#B4C0CF] hover:bg-[#E4DFD4]/60 dark:hover:bg-[#0F2038]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Interactive Editorial Timeline */}
        <div className="relative mt-10">
          {/* Vertical architectural spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-0 bottom-0 left-[210px] w-px bg-[#D4CEC0] dark:bg-[#1E3452]"
          />

          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="grid grid-cols-1 md:grid-cols-[210px_1fr] gap-4 md:gap-10 items-start"
                >
                  {/* Date & Category Index */}
                  <div className="md:text-right md:pr-8 pt-1 relative">
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute -right-[5px] top-2.5 h-[9px] w-[9px] rotate-45 border border-[#B89352] bg-[#F8F6F1] dark:bg-[#081322] dark:border-[#D4B475]"
                    />
                    <p className="font-mono text-xs font-medium tabular-nums text-[#9E7C3E] dark:text-[#D4B475]">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs text-[#4A596C] dark:text-[#9EB0C5]">
                      {item.category}
                    </p>
                  </div>

                  {/* Milestone Card (Single Elevation, Hairline Border) */}
                  <div className="rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-[#FCFBF8] dark:bg-[#0F2038] p-6 sm:p-7 transition-colors hover:border-[#0E6B6E]/60 dark:hover:border-[#D4B475]/60">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
                        {item.title}
                      </h3>
                      <span className="text-xs text-[#4A596C] dark:text-[#9EB0C5]">
                        {item.verified ? 'Verified' : 'Placeholder · Ready to verify'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#0E6B6E] dark:text-[#2CA6A4]">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF] max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
