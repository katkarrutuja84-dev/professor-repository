import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, PencilLine } from 'lucide-react';
import { ProfileData } from '../types/portfolio';
import PortraitFrame from './PortraitFrame';

interface HeroSectionProps {
  profile: ProfileData;
  onUploadPortrait: (dataUrl: string) => void;
  onRemovePortrait: () => void;
  onOpenEditor: () => void;
}

export default function HeroSection({
  profile,
  onUploadPortrait,
  onRemovePortrait,
  onOpenEditor,
}: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden editorial-surface border-b border-[#E4DFD4] dark:border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
              {profile.roleTitle}
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,5rem)] font-semibold leading-[1.03] tracking-tight text-[#0B192C] dark:text-[#F5F2EA]">
              {profile.fullName}
            </h1>

            <p className="mt-5 font-serif text-[clamp(1.35rem,2.1vw,1.85rem)] italic leading-snug text-[#27384D] dark:text-[#D4DFEA] max-w-2xl">
              &ldquo;{profile.tagline}&rdquo;
            </p>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#4A596C] dark:text-[#A9B8CA] max-w-xl">
              {profile.heroSummary}
            </p>

            {/* Editable Academic Designation Metadata (Unboxed, typographic separators) */}
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[#D4CEC0] dark:border-[#1E3452] py-3.5 text-[13px] text-[#3E4C5E] dark:text-[#B4C0CF]">
              <span className="font-medium text-[#0B192C] dark:text-[#F5F2EA]">
                {profile.specialization}
              </span>
              <span aria-hidden="true" className="text-[#B89352] dark:text-[#D4B475]">
                /
              </span>
              <span>{profile.institution}</span>
              <button
                type="button"
                onClick={onOpenEditor}
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#0E6B6E] dark:text-[#D4B475] hover:underline cursor-pointer whitespace-nowrap"
              >
                <PencilLine className="h-3 w-3" />
                Personalize
              </button>
            </div>

            {/* Two Requested CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('journey')}
                className="inline-flex items-center gap-2 rounded-md bg-[#0B192C] dark:bg-[#D4B475] px-6 py-3.5 text-sm font-medium text-[#F8F6F1] dark:text-[#081322] transition-colors hover:bg-[#0E6B6E] dark:hover:bg-[#E5CFA0] cursor-pointer whitespace-nowrap"
              >
                Explore My Journey
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('teaching')}
                className="inline-flex items-center gap-2 rounded-md border border-[#0B192C]/30 dark:border-[#D4B475]/45 px-6 py-3.5 text-sm font-medium text-[#0B192C] dark:text-[#F5F2EA] transition-colors hover:border-[#0E6B6E] hover:text-[#0E6B6E] dark:hover:border-[#D4B475] dark:hover:text-[#D4B475] cursor-pointer whitespace-nowrap"
              >
                My Teaching Philosophy
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:pl-4"
          >
            <div className="mx-auto max-w-[440px] lg:max-w-none">
              <PortraitFrame
                portraitDataUrl={profile.portraitDataUrl}
                fullName={profile.fullName}
                onUploadPortrait={onUploadPortrait}
                onRemovePortrait={onRemovePortrait}
                aspectClass="aspect-[4/5]"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Academic Identity Strip below Hero Split */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#D4CEC0] dark:border-[#1E3452] pt-8">
          <div>
            <p className="font-mono text-[11px] tracking-widest uppercase text-[#9E7C3E] dark:text-[#D4B475]">
              01 · Identity
            </p>
            <p className="mt-1.5 font-serif text-xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
              Medical Education
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A596C] dark:text-[#9EB0C5]">
              Structured academic instruction and ethical learner formation.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-widest uppercase text-[#9E7C3E] dark:text-[#D4B475]">
              02 · Pedagogy
            </p>
            <p className="mt-1.5 font-serif text-xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
              Student-Centered
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A596C] dark:text-[#9EB0C5]">
              Interactive sessions cultivating clarity, curiosity, and critical thinking.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-widest uppercase text-[#9E7C3E] dark:text-[#D4B475]">
              03 · Scholarship
            </p>
            <p className="mt-1.5 font-serif text-xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
              Research &amp; Growth
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A596C] dark:text-[#9EB0C5]">
              Continuous engagement with academic dialogue and faculty development.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-widest uppercase text-[#9E7C3E] dark:text-[#D4B475]">
              04 · Stewardship
            </p>
            <p className="mt-1.5 font-serif text-xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
              Compassionate Mentoring
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A596C] dark:text-[#9EB0C5]">
              Guiding future professionals with integrity beyond the classroom.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
