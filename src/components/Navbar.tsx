import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenEditor: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'research', label: 'Research' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  onOpenEditor,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8F6F1]/92 dark:bg-[#081322]/92 backdrop-blur-md border-b border-[#D4CEC0]/80 dark:border-[#1E3452]/90'
          : 'bg-[#F8F6F1]/75 dark:bg-[#081322]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[72px] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line Display Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-serif text-[22px] sm:text-2xl font-semibold tracking-tight text-[#0B192C] dark:text-[#F5F2EA] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Kavita Deshmukh
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium tracking-wide text-[#3E4C5E] dark:text-[#B4C0CF]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0B192C] dark:hover:text-[#F5F2EA] ${
                  isActive
                    ? 'text-[#0B192C] dark:text-[#F5F2EA]'
                    : 'text-[#4A596C] dark:text-[#9EB0C5]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0E6B6E] dark:bg-[#D4B475]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white/70 dark:bg-[#0F2038]/80 text-[#0B192C] dark:text-[#D4B475] transition-colors hover:border-[#0E6B6E] dark:hover:border-[#D4B475] cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenEditor}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0B192C] dark:bg-[#D4B475] px-4 py-2 text-[13px] font-medium text-[#F8F6F1] dark:text-[#081322] whitespace-nowrap shrink-0 transition-colors hover:bg-[#0E6B6E] dark:hover:bg-[#E5CFA0] cursor-pointer"
          >
            Edit Profile
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex xl:hidden h-10 w-10 items-center justify-center rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white/70 dark:bg-[#0F2038]/80 text-[#0B192C] dark:text-[#F5F2EA] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="xl:hidden border-t border-[#D4CEC0] dark:border-[#1E3452] bg-[#FCFBF8] dark:bg-[#0B192C] px-6 py-5 shadow-sm"
          >
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0E6B6E]/10 dark:bg-[#D4B475]/15 text-[#0E6B6E] dark:text-[#D4B475]'
                        : 'text-[#3E4C5E] dark:text-[#B4C0CF] hover:bg-[#F1EFE9] dark:hover:bg-[#0F2038]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-[#E4DFD4] dark:border-[#1E3452] sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEditor();
                }}
                className="w-full rounded-md bg-[#0B192C] dark:bg-[#D4B475] px-4 py-2.5 text-sm font-medium text-[#F8F6F1] dark:text-[#081322] cursor-pointer"
              >
                Edit Profile &amp; Portrait
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
