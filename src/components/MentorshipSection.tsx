import { motion } from 'framer-motion';
import { MENTORSHIP_PILLARS, TESTIMONIALS } from '../data/defaultPortfolio';

export default function MentorshipSection() {
  return (
    <section
      id="mentorship"
      className="py-20 lg:py-28 border-b border-[#E4DFD4] dark:border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
            Student Mentorship
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.12] text-[#0B192C] dark:text-[#F5F2EA]">
            Beyond the Classroom — Building Confident, Competent and Compassionate Professionals.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4A596C] dark:text-[#A9B8CA]">
            True academic stewardship extends well past syllabi and assessments—nurturing resilience,
            ethical responsibility, and self-assurance across every stage of learner growth.
          </p>
        </div>

        {/* 6 Mentorship Pillars */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {MENTORSHIP_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="border-t border-[#D4CEC0] dark:border-[#1E3452] pt-5"
            >
              <span className="font-mono text-xs tabular-nums text-[#9E7C3E] dark:text-[#D4B475]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Authentic Student Testimonial Slots (Subject to Permission) */}
        <div className="mt-16 pt-12 border-t border-[#D4CEC0] dark:border-[#1E3452]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <h3 className="font-serif text-3xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
              Student &amp; Peer Reflections
            </h3>
            <p className="text-xs text-[#4A596C] dark:text-[#9EB0C5]">
              Authentic testimonials will be published only with explicit permission.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col justify-between rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-[#FCFBF8] dark:bg-[#0F2038] p-7"
              >
                <blockquote className="font-serif text-lg italic leading-relaxed text-[#27384D] dark:text-[#D4DFEA]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-[#E4DFD4] dark:border-[#1E3452]">
                  <p className="text-sm font-medium text-[#0B192C] dark:text-[#F5F2EA]">
                    {t.studentName}
                  </p>
                  <p className="text-xs text-[#4A596C] dark:text-[#9EB0C5]">{t.program}</p>
                  <p className="mt-1 text-[11px] text-[#9E7C3E] dark:text-[#D4B475]">
                    {t.statusNote}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
