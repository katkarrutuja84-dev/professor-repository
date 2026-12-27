import { ExternalLink } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface FooterProps {
  profile: ProfileData;
}

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#teaching', label: 'Teaching' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#research', label: 'Research' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B192C] text-[#F5F2EA]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-16">
        {/* Top Row: Brand & Quick Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1E3452]">
          <div className="lg:col-span-5">
            <p className="font-serif text-3xl font-semibold tracking-tight text-[#F5F2EA]">
              {profile.fullName}
            </p>
            <p className="mt-2 text-xs tracking-[0.16em] uppercase text-[#2CA6A4]">
              {profile.roleTitle}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9EB0C5]">
              &ldquo;Empowering Minds. Advancing Knowledge. Inspiring the Future of Medical
              Education.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4B475] mb-4">
              Portfolio Index
            </p>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2.5 text-sm text-[#B4C0CF]"
            >
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#D4B475] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Mandatory Premium Website Design & Development Credits */}
        <div className="my-12 rounded-md border border-[#D4B475]/40 bg-[#081322] px-6 py-9 sm:px-10 text-center">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#B4C0CF]">
            Designed &amp; Developed By
          </p>

          <a
            href="https://dypcoeiincubationcentre.com/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 font-serif text-[clamp(1.7rem,3vw,2.5rem)] font-semibold tracking-wide text-[#D4B475] transition-colors hover:text-[#E5CFA0] focus-visible:outline-[#D4B475]"
          >
            <span>DYPCOEI Incubation Centre</span>
            <ExternalLink aria-hidden="true" className="h-5 w-5 shrink-0 opacity-85" />
          </a>

          <p className="mt-2.5 text-xs sm:text-[13px] tracking-[0.14em] text-[#CBD5E1]">
            Innovation &bull; Technology &bull; Entrepreneurship
          </p>

          <p className="mt-4 text-xs text-[#9EB0C5]">
            Official Website:{' '}
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4B475] underline underline-offset-4 decoration-[#D4B475]/50 hover:text-[#E5CFA0]"
            >
              https://dypcoeiincubationcentre.com/index.html
            </a>
          </p>
        </div>

        {/* Quiet Copyright Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8FA2B8]">
          <p>
            &copy; {year} {profile.fullName}. All rights reserved.
          </p>
          <p>Where Knowledge Meets Compassion.</p>
        </div>
      </div>
    </footer>
  );
}
