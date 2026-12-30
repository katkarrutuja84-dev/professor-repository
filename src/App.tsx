/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DEFAULT_GALLERY, DEFAULT_PROFILE } from './data/defaultPortfolio';
import { GalleryItem, ProfileData } from './types/portfolio';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import AcademicJourneySection from './components/AcademicJourneySection';
import TeachingPhilosophySection from './components/TeachingPhilosophySection';
import ExpertiseSection from './components/ExpertiseSection';
import ResearchSection from './components/ResearchSection';
import AchievementsSection from './components/AchievementsSection';
import MentorshipSection from './components/MentorshipSection';
import GallerySection from './components/GallerySection';
import QuotesSection from './components/QuotesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProfileEditorDrawer from './components/ProfileEditorDrawer';

const PROFILE_STORAGE_KEY = 'prof_kavita_deshmukh_profile_v2';
const GALLERY_STORAGE_KEY = 'prof_kavita_deshmukh_user_gallery_v1';
const THEME_STORAGE_KEY = 'prof_kavita_deshmukh_theme_v1';

const SECTION_IDS = [
  'home',
  'about',
  'journey',
  'teaching',
  'expertise',
  'research',
  'achievements',
  'gallery',
  'contact',
];

function loadProfile(): ProfileData {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadUserGallery(): GalleryItem[] {
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => loadProfile());
  const [userGallery, setUserGallery] = useState<GalleryItem[]>(() => loadUserGallery());
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [editorOpen, setEditorOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Apply dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  // Persist profile edits
  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors (e.g., very large portrait image)
    }
  }, [profile]);

  // Persist user-uploaded gallery images
  useEffect(() => {
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(userGallery));
    } catch {
      // Ignore storage quota errors
    }
  }, [userGallery]);

  // Track active section while scrolling
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleUploadPortrait = (dataUrl: string) => {
    setProfile((prev) => ({ ...prev, portraitDataUrl: dataUrl }));
  };

  const handleRemovePortrait = () => {
    setProfile((prev) => ({ ...prev, portraitDataUrl: null }));
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
  };

  const handleAddGalleryPhoto = (item: GalleryItem) => {
    setUserGallery((prev) => [item, ...prev]);
  };

  const handleRemoveGalleryPhoto = (id: string) => {
    setUserGallery((prev) => prev.filter((item) => item.id !== id));
  };

  const galleryItems = [...userGallery, ...DEFAULT_GALLERY];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F6F1] text-[#0B192C] dark:bg-[#081322] dark:text-[#F5F2EA] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0B192C] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F8F6F1]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenEditor={() => setEditorOpen(true)}
        />

        <main id="main-content">
          <HeroSection
            profile={profile}
            onUploadPortrait={handleUploadPortrait}
            onRemovePortrait={handleRemovePortrait}
            onOpenEditor={() => setEditorOpen(true)}
          />
          <AboutSection
            profile={profile}
            onUploadPortrait={handleUploadPortrait}
            onRemovePortrait={handleRemovePortrait}
            onOpenEditor={() => setEditorOpen(true)}
          />
          <AcademicJourneySection />
          <TeachingPhilosophySection />
          <ExpertiseSection />
          <ResearchSection />
          <AchievementsSection />
          <MentorshipSection />
          <GallerySection
            items={galleryItems}
            onAddPhoto={handleAddGalleryPhoto}
            onRemovePhoto={handleRemoveGalleryPhoto}
          />
          <QuotesSection />
          <ContactSection
            profile={profile}
            onOpenEditor={() => setEditorOpen(true)}
          />
        </main>

        <Footer profile={profile} />
        <BackToTop />

        <ProfileEditorDrawer
          isOpen={editorOpen}
          profile={profile}
          onClose={() => setEditorOpen(false)}
          onSave={setProfile}
          onReset={handleResetProfile}
        />
      </div>
    </MotionConfig>
  );
}
