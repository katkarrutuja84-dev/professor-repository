import {
  AchievementItem,
  ExpertiseArea,
  GalleryItem,
  JourneyItem,
  MentorshipPillar,
  ProfileData,
  PublicationItem,
  TeachingPillar,
  TestimonialItem,
} from '../types/portfolio';

export const DEFAULT_PROFILE: ProfileData = {
  fullName: 'Professor Kavita Deshmukh',
  roleTitle: 'Professor · Medical Educator · Mentor',
  tagline:
    "Shaping Tomorrow's Healthcare Professionals Through Knowledge, Compassion and Excellence.",
  heroSummary:
    'Empowering minds, advancing scholarly inquiry, and cultivating ethical, student-centered learning environments across medical education.',
  specialization: '[Specialization / Subject — Click Edit Profile to personalize]',
  institution: '[Institution Name — Click Edit Profile to personalize]',
  qualifications: '[Verified educational qualifications to be added]',
  teachingExperience: '[Years & academic appointments to be added]',
  email: '',
  phone: '',
  linkedinUrl: '',
  portraitDataUrl: '/src/assets/images/professor_portrait_kavita_1798641926311.jpg',
  bioParagraphs: [
    'Professor Kavita Deshmukh is an academic professional dedicated to fostering thoughtful, compassionate, and rigorous learning in medical education. Her work centers on helping learners translate foundational theory into ethical, reflective understanding.',
    'This portfolio gathers her evolving academic profile, teaching philosophy, areas of educational expertise, scholarly engagements, and commitment to student mentorship. Specific institutional appointments, academic degrees, and publication records remain ready for verified updates through the Profile Editor.',
  ],
  academicInterests: [
    'Student-centered curriculum design',
    'Competency-oriented assessment methods',
    'Interactive lecture & seminar facilitation',
    'Academic mentoring and learner wellbeing',
    'Reflective ethics in healthcare education',
  ],
  researchInterests: [
    'Pedagogical innovation in medical education',
    'Formative assessment and feedback literacy',
    'Faculty development and reflective teaching',
    'Interdisciplinary learning frameworks',
  ],
};

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'j-1',
    period: 'Date to be added',
    title: 'Academic Foundation & Higher Qualifications',
    institution: '[University / Institution Name]',
    category: 'Qualifications',
    description:
      'Space reserved for verified degrees, academic honours, and foundational coursework relevant to medical education.',
    verified: false,
  },
  {
    id: 'j-2',
    period: 'Date to be added',
    title: 'Entry into Teaching & Classroom Instruction',
    institution: '[Department / Institution Name]',
    category: 'Teaching',
    description:
      'Beginning of formal academic teaching responsibilities, curriculum delivery, and direct learner guidance.',
    verified: false,
  },
  {
    id: 'j-3',
    period: 'Date to be added',
    title: 'Faculty Appointment — Professor',
    institution: '[Current Institution Name]',
    category: 'Milestones',
    description:
      'Placeholder for verified promotion, departmental responsibilities, academic leadership, and institutional contributions.',
    verified: false,
  },
  {
    id: 'j-4',
    period: 'Date to be added',
    title: 'Faculty Development & Educational Workshops',
    institution: '[Workshop / Accreditation Body]',
    category: 'Development',
    description:
      'Continuous professional development in teaching methodologies, assessment design, and scholarly communication.',
    verified: false,
  },
  {
    id: 'j-5',
    period: 'Ongoing',
    title: 'Mentorship & Academic Stewardship',
    institution: '[Departmental Cohort / Institution]',
    category: 'Teaching',
    description:
      'Sustained focus on guiding students toward academic clarity, professional integrity, and lifelong curiosity.',
    verified: false,
  },
];

export const TEACHING_PILLARS: TeachingPillar[] = [
  {
    id: 'tp-1',
    index: '01',
    title: 'Student-Centered Learning',
    summary: 'Designing sessions around how learners actively construct meaning rather than passive recall.',
    practice: 'Structured dialogue, guided questioning, and adaptive pacing tailored to diverse cohorts.',
  },
  {
    id: 'tp-2',
    index: '02',
    title: 'Critical Thinking',
    summary: 'Encouraging students to interrogate assumptions, evaluate evidence, and reason transparently.',
    practice: 'Case-based inquiry prompts that move beyond memorization toward reasoned synthesis.',
  },
  {
    id: 'tp-3',
    index: '03',
    title: 'Practical Education',
    summary: 'Bridging conceptual frameworks with real-world application and disciplined observation.',
    practice: 'Structured demonstrations and reflective exercises aligned with institutional curricula.',
  },
  {
    id: 'tp-4',
    index: '04',
    title: 'Interactive Teaching',
    summary: 'Turning lectures and seminars into collaborative forums for clarity and shared discovery.',
    practice: 'Small-group discussions, peer explanation cycles, and timely feedback loops.',
  },
  {
    id: 'tp-5',
    index: '05',
    title: 'Lifelong Learning',
    summary: 'Equipping emerging professionals with habits of curiosity that outlast any single examination.',
    practice: 'Information literacy, self-directed study planning, and critical reading routines.',
  },
  {
    id: 'tp-6',
    index: '06',
    title: 'Ethical Values',
    summary: 'Placing honesty, accountability, and respect for human dignity at the heart of scholarship.',
    practice: 'Embedding ethical reflection into classroom conversations and academic evaluation.',
  },
  {
    id: 'tp-7',
    index: '07',
    title: 'Professional Development',
    summary: 'Cultivating clear communication, collaborative poise, and readiness for responsibility.',
    practice: 'Presentation coaching, constructive critique, and structured reflection milestones.',
  },
  {
    id: 'tp-8',
    index: '08',
    title: 'Compassionate Education',
    summary: 'Holding high academic standards alongside empathy, patience, and approachable mentorship.',
    practice: 'Psychological safety in classrooms where thoughtful questions are always welcomed.',
  },
];

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'exp-1',
    title: 'Medical Education',
    shortNote: 'Foundational pedagogy & academic instruction',
    overview:
      'Focus on structured, learner-centered instruction designed for clarity, retention, and ethical professionalism across medical education cohorts. Note: No unverified clinical practice claims are asserted.',
    focusPoints: [
      'Concept scaffolding for complex theoretical subjects',
      'Alignment of learning objectives with learner progression',
      'Evidence-informed classroom facilitation',
    ],
    iconName: 'book',
  },
  {
    id: 'exp-2',
    title: 'Teaching Methodologies',
    shortNote: 'Interactive & reflective instruction',
    overview:
      'Blending traditional lecture clarity with active participation strategies that deepen comprehension across varied cohort sizes.',
    focusPoints: [
      'Structured active-learning modules',
      'Facilitated seminar and group discussion design',
      'Multimedia-supported visual explanation',
    ],
    iconName: 'presentation',
  },
  {
    id: 'exp-3',
    title: 'Curriculum Development',
    shortNote: 'Coherent academic sequencing',
    overview:
      'Structuring syllabi, module plans, and outcome maps that connect foundational knowledge smoothly with advanced inquiry.',
    focusPoints: [
      'Outcome-aligned syllabus blueprints',
      'Periodic content review and relevance updates',
      'Cross-topic integration frameworks',
    ],
    iconName: 'layers',
  },
  {
    id: 'exp-4',
    title: 'Student Assessment',
    shortNote: 'Fair evaluation & formative feedback',
    overview:
      'Designing balanced formative and summative evaluations aimed at diagnosing learning gaps and celebrating genuine mastery.',
    focusPoints: [
      'Clear rubric design and transparent expectations',
      'Constructive, actionable written and verbal feedback',
      'Continuous learner progress tracking',
    ],
    iconName: 'clipboard',
  },
  {
    id: 'exp-5',
    title: 'Practical Teaching',
    shortNote: 'Applied learning where applicable',
    overview:
      'Supporting structured practical sessions, demonstrations, and laboratory/applied observation frameworks strictly within verified institutional scope.',
    focusPoints: [
      'Guided observational learning protocols',
      'Safe, methodical demonstration sessions',
      'Post-session debriefing and reflective notes',
    ],
    iconName: 'microscope',
  },
  {
    id: 'exp-6',
    title: 'Academic Mentoring',
    shortNote: 'One-to-one learner stewardship',
    overview:
      'Providing calm, confidential academic counsel that helps students navigate rigorous coursework, research curiosity, and career direction.',
    focusPoints: [
      'Individualized study and growth planning',
      'Support for academic writing and presentations',
      'Confidence building through consistent encouragement',
    ],
    iconName: 'users',
  },
  {
    id: 'exp-7',
    title: 'Educational Innovation',
    shortNote: 'Modern tools with scholarly rigor',
    overview:
      'Thoughtfully adopting contemporary teaching aids and digital resources that enrich understanding without replacing human connection.',
    focusPoints: [
      'Blended digital resource curation',
      'Visual concept mapping and structured handouts',
      'Iterative feedback-driven course refinement',
    ],
    iconName: 'lightbulb',
  },
  {
    id: 'exp-8',
    title: 'Research & Professional Development',
    shortNote: 'Scholarly growth & faculty exchange',
    overview:
      'Sustaining engagement with academic literature, peer dialogue, and institutional development programs to keep teaching vibrant and current.',
    focusPoints: [
      'Literature review and scholarly inquiry',
      'Conference participation and faculty exchange',
      'Collaborative educational documentation',
    ],
    iconName: 'compass',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    title: '[Verified Journal Publication Title — Ready to Update]',
    type: 'Journals',
    venue: '[Peer-Reviewed Journal Name]',
    year: 'Year TBD',
    coAuthors: '[Author / Co-Author Names]',
    abstract:
      'Archive entry reserved for a verified journal publication, including volume, issue, citation details, and direct publisher or DOI link.',
    url: '',
    isPlaceholder: true,
  },
  {
    id: 'pub-2',
    title: '[Academic Conference Paper / Abstract — Ready to Update]',
    type: 'Conferences',
    venue: '[National / International Conference]',
    year: 'Year TBD',
    coAuthors: '[Author / Co-Author Names]',
    abstract:
      'Placeholder entry for verified conference participation, proceedings citation, or peer-reviewed abstract.',
    url: '',
    isPlaceholder: true,
  },
  {
    id: 'pub-3',
    title: '[Invited Academic Presentation or Keynote — Ready to Update]',
    type: 'Presentations',
    venue: '[Host Institution / Symposium]',
    year: 'Year TBD',
    coAuthors: '[Presenter Details]',
    abstract:
      'Entry prepared for invited lectures, faculty development sessions, or thematic academic presentations.',
    url: '',
    isPlaceholder: true,
  },
  {
    id: 'pub-4',
    title: '[Collaborative Educational Study — Ready to Update]',
    type: 'Collaborations',
    venue: '[Inter-Departmental / Institutional Partner]',
    year: 'Year TBD',
    coAuthors: '[Collaborating Faculty]',
    abstract:
      'Slot reserved for documented academic collaborations, curriculum research projects, or institutional reports.',
    url: '',
    isPlaceholder: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    category: 'Teaching Excellence',
    title: 'Dedication to Student-Centered Pedagogy',
    detail: 'Placeholder reserved for verified teaching commendations, best-educator recognitions, or faculty honours.',
    year: 'Pending Verification',
    verified: false,
  },
  {
    id: 'ach-2',
    category: 'Academic Achievements',
    title: 'Scholarly Milestones & Distinctions',
    detail: 'Reserved for documented institutional awards, academic fellowships, or milestone recognitions.',
    year: 'Pending Verification',
    verified: false,
  },
  {
    id: 'ach-3',
    category: 'Certifications',
    title: 'Professional Certifications & FDPs',
    detail: 'Reserved for verified faculty development programme certificates, workshops, and accredited training.',
    year: 'Pending Verification',
    verified: false,
  },
  {
    id: 'ach-4',
    category: 'Institutional Contributions',
    title: 'Committee & Academic Stewardship',
    detail: 'Reserved for verified roles in curriculum boards, quality assurance, or student welfare initiatives.',
    year: 'Pending Verification',
    verified: false,
  },
  {
    id: 'ach-5',
    category: 'Conference Participation',
    title: 'Academic Forums & Symposia',
    detail: 'Reserved for verified participation, chairing, or resource-person contributions at conferences.',
    year: 'Pending Verification',
    verified: false,
  },
  {
    id: 'ach-6',
    category: 'Student Mentoring',
    title: 'Guidance & Cohort Accomplishments',
    detail: 'Reserved for verified mentoring milestones, project supervision, and student progression honours.',
    year: 'Pending Verification',
    verified: false,
  },
];

export const MENTORSHIP_PILLARS: MentorshipPillar[] = [
  {
    id: 'mp-1',
    title: 'Academic Guidance',
    description: 'Helping students structure study strategies, master difficult concepts, and regain clarity under pressure.',
  },
  {
    id: 'mp-2',
    title: 'Career Development',
    description: 'Thoughtful conversations around academic pathways, postgraduate goals, and lifelong growth.',
  },
  {
    id: 'mp-3',
    title: 'Skill Development',
    description: 'Nurturing analytical reading, articulate presentation, teamwork, and disciplined note-making.',
  },
  {
    id: 'mp-4',
    title: 'Professional Ethics',
    description: 'Modeling humility, integrity, and responsible stewardship in every scholarly interaction.',
  },
  {
    id: 'mp-5',
    title: 'Confidence Building',
    description: 'Creating encouraging spaces where hesitant learners discover their academic voice.',
  },
  {
    id: 'mp-6',
    title: 'Holistic Development',
    description: 'Supporting balanced wellbeing alongside intellectual rigor and civic compassion.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      'Reserved space for an authentic student reflection highlighting classroom clarity, approachable guidance, and lasting academic inspiration.',
    studentName: 'Student Testimonial Slot 01',
    program: 'Course / Batch to be added',
    statusNote: 'Published subject to student permission',
    isPlaceholder: true,
  },
  {
    id: 't-2',
    quote:
      'Reserved space for a mentee perspective describing thoughtful encouragement, ethical role-modeling, and academic growth.',
    studentName: 'Student Testimonial Slot 02',
    program: 'Course / Batch to be added',
    statusNote: 'Published subject to student permission',
    isPlaceholder: true,
  },
  {
    id: 't-3',
    quote:
      'Reserved space for a colleague or alumni endorsement verified directly before publication on this portfolio.',
    studentName: 'Colleague / Alumni Slot 03',
    program: 'Affiliation to be added',
    statusNote: 'Published subject to permission',
    isPlaceholder: true,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Academic Lecture Amphitheatre',
    category: 'Academic Spaces',
    caption:
      'Editorial architectural visual representing the calm, focused environments where foundational medical education lectures take place.',
    dateLabel: 'Curated Visual',
    src: '/src/assets/images/gallery_lecture_hall_1798377543697.jpg',
  },
  {
    id: 'gal-2',
    title: 'Keynote & Conference Stage',
    category: 'Conferences',
    caption:
      'International symposium stage aesthetic honoring academic exchange, faculty development programmes, and keynote addresses.',
    dateLabel: 'Curated Visual',
    src: '/src/assets/images/gallery_conference_stage_1798377545509.jpg',
  },
  {
    id: 'gal-3',
    title: 'Medical Reference Library',
    category: 'Academic Spaces',
    caption:
      'Quiet reading room atmosphere reflecting disciplined scholarship, archival journals, and lifelong inquiry.',
    dateLabel: 'Curated Visual',
    src: '/src/assets/images/gallery_medical_library_1798377544234.jpg',
  },
  {
    id: 'gal-4',
    title: 'Curriculum Preparation & Seminar Notes',
    category: 'Teaching & Seminars',
    caption:
      'The thoughtful daily craft behind student-centered seminars, syllabus refinement, and reflective teaching notes.',
    dateLabel: 'Curated Visual',
    src: '/src/assets/images/gallery_seminar_table_1798377546455.jpg',
  },
  {
    id: 'gal-5',
    title: 'Scientific Inquiry & Precision',
    category: 'Research',
    caption:
      'Editorial still life representing curiosity, evidence-based rigor, and academic research standards.',
    dateLabel: 'Curated Visual',
    src: '/src/assets/images/gallery_research_microscope_1798377545693.jpg',
  },
];

export const QUOTES = [
  'Education is the foundation upon which excellence is built.',
  'A great teacher does not simply deliver lessons; they inspire a lifetime of learning.',
  'Knowledge becomes meaningful when it transforms lives.',
];
