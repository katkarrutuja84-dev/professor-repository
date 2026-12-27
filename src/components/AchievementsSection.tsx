import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ACHIEVEMENTS, EXPERTISE_AREAS, TEACHING_PILLARS } from '../data/defaultPortfolio';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 28;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress >= 1) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export default function AchievementsSection() {
  const verifiedCount = ACHIEVEMENTS.filter((a) => a.verified).length;

  const stats = [
    { label: 'Core Teaching Pillars', value: TEACHING_PILLARS.length, note: 'Documented ethos' },
    { label: 'Academic Expertise Domains', value: EXPERTISE_AREAS.length, note: 'Editable framework' },
    { label: 'Recognition Categories', value: ACHIEVEMENTS.length, note: 'Ready for awards' },
    { label: 'Verified Awards Listed', value: verifiedCount, note: 'Updated upon verification' },
  ];

  return (
    <section
      id="achievements"
      className="py-20 lg:py-28 bg-[#F1EFE9]/65 dark:bg-[#0B192C]/55 border-b border-[#E4DFD4] dark:border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9E7C3E] dark:text-[#D4B475]">
            Honours &amp; Milestones
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-tight text-[#0B192C] dark:text-[#F5F2EA]">
            Achievements &amp; Recognition
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4A596C] dark:text-[#A9B8CA]">
            Dedicated showcase structured exclusively for verified academic recognitions, faculty
            certifications, and institutional contributions. Placeholder entries remain clearly marked
            until confirmed.
          </p>
        </div>

        {/* Honest Animated Statistics Row */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#D4CEC0] dark:border-[#1E3452] divide-y lg:divide-y-0 lg:divide-x divide-[#D4CEC0] dark:divide-[#1E3452]">
          {stats.map((stat) => (
            <div key={stat.label} className="py-7 px-4 sm:px-6 text-left">
              <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#0B192C] dark:text-[#D4B475]">
                <AnimatedCounter target={stat.value} />
              </p>
              <p className="mt-2 text-sm font-medium text-[#0B192C] dark:text-[#F5F2EA]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#4A596C] dark:text-[#9EB0C5]">{stat.note}</p>
            </div>
          ))}
        </div>

        {/* Gold-Accented Recognition Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col justify-between rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-[#FCFBF8] dark:bg-[#0F2038] p-7 transition-colors hover:border-[#B89352] dark:hover:border-[#D4B475]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E4DFD4] dark:border-[#1E3452]">
                  <span className="text-xs font-medium tracking-wider uppercase text-[#9E7C3E] dark:text-[#D4B475]">
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#6B7A8D] dark:text-[#8496AB]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug text-[#0B192C] dark:text-[#F5F2EA]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF]">
                  {item.detail}
                </p>
              </div>

              <p className="mt-6 text-xs font-medium text-[#4A596C] dark:text-[#9EB0C5]">
                {item.year}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
