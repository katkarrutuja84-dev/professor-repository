import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PUBLICATIONS } from '../data/defaultPortfolio';
import { PublicationType } from '../types/portfolio';

const PUB_FILTERS: Array<'All' | PublicationType> = [
  'All',
  'Journals',
  'Conferences',
  'Presentations',
  'Collaborations',
];

export default function ResearchSection() {
  const [filter, setFilter] = useState<'All' | PublicationType>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((item) => {
      const matchCat = filter === 'All' || item.type === filter;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q) ||
        item.abstract.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [filter, query]);

  return (
    <section
      id="research"
      className="py-20 lg:py-28 border-b border-[#E4DFD4] dark:border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D4CEC0] dark:border-[#1E3452]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
              Scholarly Archive
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-tight text-[#0B192C] dark:text-[#F5F2EA]">
              Research &amp; Publications
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A596C] dark:text-[#A9B8CA]">
              Structured archive for journal publications, conference proceedings, academic
              presentations, and research collaborations. Only verified citations and publisher links
              should be published here.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7A8D]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search archive..."
              aria-label="Search research publications"
              className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] pl-9 pr-3 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter publications by category"
        >
          {PUB_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0E6B6E] dark:bg-[#D4B475] text-white dark:text-[#081322]'
                    : 'text-[#3E4C5E] dark:text-[#B4C0CF] hover:bg-[#E4DFD4]/60 dark:hover:bg-[#0F2038]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Publication Ledger */}
        <div className="mt-8 divide-y divide-[#D4CEC0] dark:divide-[#1E3452] border-y border-[#D4CEC0] dark:border-[#1E3452]">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((pub, idx) => (
                <motion.article
                  key={pub.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-2 flex lg:flex-col items-baseline gap-3 lg:gap-1">
                    <span className="font-mono text-xs tabular-nums text-[#9E7C3E] dark:text-[#D4B475]">
                      REF. {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-medium text-[#4A596C] dark:text-[#9EB0C5]">
                      {pub.type} · {pub.year}
                    </span>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-serif text-2xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
                      {pub.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#0E6B6E] dark:text-[#2CA6A4]">
                      {pub.venue}{' '}
                      <span aria-hidden="true" className="mx-1.5 text-[#B89352]">
                        ·
                      </span>
                      <span className="text-[#4A596C] dark:text-[#9EB0C5]">{pub.coAuthors}</span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#B4C0CF] max-w-2xl">
                      {pub.abstract}
                    </p>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end items-start pt-1">
                    {pub.url ? (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E6B6E] dark:text-[#D4B475] hover:underline whitespace-nowrap"
                      >
                        View Record
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs italic text-[#6B7A8D] dark:text-[#8496AB] whitespace-nowrap">
                        DOI pending
                      </span>
                    )}
                  </div>
                </motion.article>
              ))
            ) : (
              <div className="py-12 text-center text-sm text-[#4A596C] dark:text-[#9EB0C5]">
                No archive records match your current search.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
