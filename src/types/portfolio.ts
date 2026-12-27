export interface ProfileData {
  fullName: string;
  roleTitle: string;
  tagline: string;
  heroSummary: string;
  specialization: string;
  institution: string;
  qualifications: string;
  teachingExperience: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  portraitDataUrl: string | null;
  bioParagraphs: string[];
  academicInterests: string[];
  researchInterests: string[];
}

export type JourneyCategory = 'Qualifications' | 'Teaching' | 'Milestones' | 'Development';

export interface JourneyItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  category: JourneyCategory;
  description: string;
  verified: boolean;
}

export interface TeachingPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  practice: string;
}

export interface ExpertiseArea {
  id: string;
  title: string;
  shortNote: string;
  overview: string;
  focusPoints: string[];
  iconName:
    | 'book'
    | 'presentation'
    | 'layers'
    | 'clipboard'
    | 'microscope'
    | 'users'
    | 'lightbulb'
    | 'compass';
}

export type PublicationType = 'Journals' | 'Conferences' | 'Presentations' | 'Collaborations';

export interface PublicationItem {
  id: string;
  title: string;
  type: PublicationType;
  venue: string;
  year: string;
  coAuthors: string;
  abstract: string;
  url: string;
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  detail: string;
  year: string;
  verified: boolean;
}

export interface MentorshipPillar {
  id: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  studentName: string;
  program: string;
  statusNote: string;
  isPlaceholder?: boolean;
}

export type GalleryCategory =
  | 'Academic Spaces'
  | 'Teaching & Seminars'
  | 'Research'
  | 'Conferences';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  dateLabel: string;
  src: string;
  isUserUploaded?: boolean;
}
