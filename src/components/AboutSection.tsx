import { motion } from 'framer-motion';
import { PencilLine } from 'lucide-react';
import { ProfileData } from '../types/portfolio';
import PortraitFrame from './PortraitFrame';

interface AboutSectionProps {
  profile: ProfileData;
  onUploadPortrait: (dataUrl: string) => void;
  onRemovePortrait: () => void;
  onOpenEditor: () => void;
}

export default function AboutSection({
  profile,
  onUploadPortrait,
  onRemovePortrait,
  onOpenEditor,
}: AboutSectionProps) {
  const credentialRows = [
    { label: 'Designation', value: 'Professor' },
    { label: 'Institution', value: profile.institution },
    { label: 'Specialization', value: profile.specialization },
    { label: 'Qualifications', value: profile.qualifications },
    { label: 'Teaching Experience', value: profile.teachingExperience },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 border-b border-[#E4DFD4] dark:border-[#1E3452]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#D4CEC0] dark:border-[#1E3452]">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
              About Professor Kavita Deshmukh
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#0B192C] dark:text-[#F5F2EA]">
              Academic Profile &amp; Biography
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-medium text-[#0E6B6E] dark:text-[#D4B475] hover:underline cursor-pointer"
          >
            <PencilLine className="h-3.5 w-3.5" />
            Update Biography &amp; Details
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait Pedestal + Credentials Table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="max-w-[360px]">
              <PortraitFrame
                portraitDataUrl={profile.portraitDataUrl}
                fullName={profile.fullName}
                onUploadPortrait={onUploadPortrait}
                onRemovePortrait={onRemovePortrait}
                aspectClass="aspect-[4/5]"
                compact
              />
            </div>

            <dl className="divide-y divide-[#D4CEC0] dark:divide-[#1E3452] border-y border-[#D4CEC0] dark:border-[#1E3452]">
              {credentialRows.map((row) => (
                <div key={row.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3.5">
                  <dt className="text-xs font-medium tracking-wider uppercase text-[#4A596C] dark:text-[#9EB0C5]">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#0B192C] dark:text-[#F5F2EA]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right Column: Editorial Prose + Academic & Research Interests */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="space-y-6 max-w-[66ch]">
              {profile.bioParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`text-[16px] leading-[1.85] text-[#27384D] dark:text-[#CBD5E1] ${
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#0B192C] dark:first-letter:text-[#D4B475]'
                      : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-10 pt-10 border-t border-[#D4CEC0] dark:border-[#1E3452]">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
                  Academic Interests
                </h3>
                <ul className="mt-4 divide-y divide-[#E4DFD4] dark:divide-[#1E3452]/80">
                  {profile.academicInterests.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
                  Research Interests
                </h3>
                <ul className="mt-4 divide-y divide-[#E4DFD4] dark:divide-[#1E3452]/80">
                  {profile.researchInterests.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-[#FCFBF8] dark:bg-[#0F2038] p-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9E7C3E] dark:text-[#D4B475]">
                Contributions to Medical Education
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF]">
                Dedicated to fostering reflective learning environments where foundational concepts,
                ethical conduct, and compassionate student guidance strengthen the next generation of
                healthcare professionals. Specific institutional committees and teaching awards may be
                added once verified.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
