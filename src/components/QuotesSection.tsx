import { motion } from 'framer-motion';
import { QUOTES } from '../data/defaultPortfolio';

export default function QuotesSection() {
  return (
    <section
      aria-label="Inspirational Quotes"
      className="relative py-24 lg:py-32 bg-[#0B192C] text-[#F5F2EA] border-b border-[#1E3452] overflow-hidden"
    >
      {/* Subtle radial gold illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(44,166,164,0.14),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(212,180,117,0.10),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-10 text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4B475]">
          Reflections on Education
        </p>

        <div className="mt-12 space-y-14">
          {QUOTES.map((quote, idx) => (
            <motion.blockquote
              key={quote}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="mx-auto max-w-3xl"
            >
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="mx-auto mb-14 h-px w-20 bg-[#D4B475]/45"
                />
              )}
              <p className="font-serif text-[clamp(1.65rem,3vw,2.6rem)] italic font-normal leading-[1.35] text-[#F5F2EA]">
                &ldquo;{quote}&rdquo;
              </p>
            </motion.blockquote>
          ))}
        </div>

        <p className="mt-16 text-xs tracking-[0.16em] uppercase text-[#9EB0C5]">
          A remarkable educator inspires not only students, but generations of future professionals.
        </p>
      </div>
    </section>
  );
}
