import { motion } from 'framer-motion';
import { TEACHING_PILLARS } from '../data/defaultPortfolio';

export default function TeachingPhilosophySection() {
  return (
    <section id="teaching" className="py-20 lg:py-28 border-b border-[#E4DFD4] dark:border-[#1E3452]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14 border-b border-[#D4CEC0] dark:border-[#1E3452]">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
              Teaching Philosophy
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.12] text-[#0B192C] dark:text-[#F5F2EA]">
              Teaching Is Not Just About Sharing Knowledge. It Is About Inspiring Understanding.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4A596C] dark:text-[#A9B8CA] max-w-2xl">
              Every classroom interaction is an opportunity to nurture disciplined curiosity, ethical
              judgment, and lasting compassion—principles that define responsible healthcare education.
            </p>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden border border-[#D4CEC0] dark:border-[#1E3452] bg-[#0B192C]">
              <img
                src="/src/assets/images/gallery_seminar_table_1798377546455.jpg"
                alt="Editorial still life representing thoughtful curriculum preparation and seminar notes"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
            <figcaption className="mt-2.5 text-xs italic font-serif text-[#4A596C] dark:text-[#9EB0C5]">
              Fig. 1 — Thoughtful preparation and reflective pedagogy behind every academic session.
            </figcaption>
          </div>
        </div>

        {/* 8 Teaching Pillars in Clean Hairline Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D4CEC0] dark:border-[#1E3452]">
          {TEACHING_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group border-r border-b border-[#D4CEC0] dark:border-[#1E3452] p-7 bg-[#F8F6F1] dark:bg-[#081322] transition-colors hover:bg-[#FCFBF8] dark:hover:bg-[#0F2038]"
            >
              <span className="font-mono text-xs tabular-nums text-[#9E7C3E] dark:text-[#D4B475]">
                {pillar.index}
              </span>
              <h3 className="mt-3 font-serif text-[22px] font-semibold leading-snug text-[#0B192C] dark:text-[#F5F2EA]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF]">
                {pillar.summary}
              </p>
              <p className="mt-4 pt-4 border-t border-[#E4DFD4] dark:border-[#1E3452] text-xs leading-relaxed text-[#4A596C] dark:text-[#9EB0C5]">
                {pillar.practice}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
