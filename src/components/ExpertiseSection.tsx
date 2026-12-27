import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  Layers,
  Lightbulb,
  Microscope,
  Presentation,
  Users,
} from 'lucide-react';
import { EXPERTISE_AREAS } from '../data/defaultPortfolio';
import { ExpertiseArea } from '../types/portfolio';

const ICON_MAP: Record<ExpertiseArea['iconName'], React.ComponentType<{ className?: string }>> = {
  book: BookOpen,
  presentation: Presentation,
  layers: Layers,
  clipboard: ClipboardCheck,
  microscope: Microscope,
  users: Users,
  lightbulb: Lightbulb,
  compass: Compass,
};

export default function ExpertiseSection() {
  const [activeId, setActiveId] = useState(EXPERTISE_AREAS[0].id);
  const current = EXPERTISE_AREAS.find((e) => e.id === activeId) ?? EXPERTISE_AREAS[0];
  const ActiveIcon = ICON_MAP[current.iconName];

  return (
    <section
      id="expertise"
      className="py-20 lg:py-28 bg-[#0B192C] text-[#F5F2EA] border-b border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#1E3452]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#2CA6A4]">
              Academic Specialization
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-tight text-[#F5F2EA]">
              Medical Education &amp; Academic Expertise
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-[#9EB0C5] max-w-md">
            Editable academic domains structured for faculty profiles. No clinical practice claims or
            unverified credentials are represented.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Domain List */}
          <div className="lg:col-span-5 divide-y divide-[#1E3452] border-y border-[#1E3452]">
            {EXPERTISE_AREAS.map((area, index) => {
              const isSelected = area.id === activeId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveId(area.id)}
                  className={`w-full flex items-center justify-between gap-4 py-4 px-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F2038] text-[#F5F2EA]'
                      : 'text-[#B4C0CF] hover:bg-[#0F2038]/55 hover:text-[#F5F2EA]'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-[11px] tabular-nums text-[#D4B475] shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-xl font-medium truncate">{area.title}</p>
                      <p className="text-xs text-[#9EB0C5] truncate">{area.shortNote}</p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-px w-5 shrink-0 transition-colors ${
                      isSelected ? 'bg-[#D4B475]' : 'bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Expertise Detail Panel + Editorial Image */}
          <div className="lg:col-span-7 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-md border border-[#1E3452] bg-[#0F2038] p-7 sm:p-9"
              >
                <div className="flex items-center gap-3.5 text-[#D4B475]">
                  <ActiveIcon className="h-5 w-5" />
                  <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#2CA6A4]">
                    {current.shortNote}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#F5F2EA]">
                  {current.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.75] text-[#CBD5E1] max-w-2xl">
                  {current.overview}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#1E3452] space-y-3">
                  {current.focusPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-baseline gap-3 text-sm text-[#D4DFEA]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rotate-45 bg-[#D4B475] shrink-0 translate-y-[-1px]"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <figure className="overflow-hidden border border-[#1E3452] bg-[#081322]">
              <img
                src="/src/assets/images/gallery_research_microscope_1798377545693.jpg"
                alt="Editorial scientific still life representing scholarly rigor in medical education"
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
