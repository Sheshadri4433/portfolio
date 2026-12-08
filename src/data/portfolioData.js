/**
 * CENTRAL PORTFOLIO DATA FILE
 * ---------------------------
 * Edit this file to update all personal information, skills, projects,
 * timeline items, social links, resume/photo paths, and Formspree settings.
 */

export const portfolioData = {
  personal: {
    name: 'Sheshadri S',
    shortName: 'Sheshadri',
    tagline: 'Web Developer / Designer / Student',
    typingRoles: [
      'Web Developer',
      'UI/UX Designer',
      'AI & ML Student',
      'Aspiring AI & ML Developer',
    ],
    location: 'India',
    // Place your actual photo at public/photo.jpg
    photo: '/photo.jpg',
    // Place your actual resume PDF at public/resume.pdf
    resume: '/resume.pdf',
    resumeFileName: 'Sheshadri_S_Resume.pdf',
    availabilityBadge: 'Open to Internships & Collaborations',
  },

  about: {
    heading: 'About Me',
    subheading: 'Turning curiosity into practical software & intelligent systems.',
    paragraphs: [
      'I am Sheshadri S, an aspiring AI & Machine Learning professional with a strong passion for technology, innovation, and software development. I enjoy building creative digital solutions, exploring emerging technologies, and transforming ideas into practical projects. I continuously strive to enhance my knowledge, embrace new challenges, and grow as a technology professional.',
      'My goal is to create impactful digital solutions, explore innovative ideas, and build a successful career in the technology industry.',
    ],
    // Strictly factual focus cards derived from provided background (no invented stats)
    highlights: [
      { label: 'Current Focus', value: 'AI & Machine Learning' },
      { label: 'Academic Track', value: 'Semester 3 · B.Tech / Bachelor’s' },
      { label: 'Core Craft', value: 'Web Development & UI Design' },
    ],
  },

  skillCategories: [
    {
      id: 'programming-web',
      title: 'Programming & Web',
      description: 'Core languages and frontend building blocks.',
      items: [
        { name: 'C++ Programming', tag: 'Language' },
        { name: 'Python Programming', tag: 'Language' },
        { name: 'JavaScript', tag: 'Language' },
        { name: 'HTML & CSS', tag: 'Frontend' },
        { name: 'React.js', tag: 'Framework' },
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      description: 'Exploring intelligent workflows and modern generative tools.',
      items: [
        { name: 'AI & Machine Learning', tag: 'Core Domain' },
        { name: 'Generative AI', tag: 'Applied AI' },
        { name: 'Prompt Engineering', tag: 'LLM Craft' },
      ],
    },
    {
      id: 'tools-workflow',
      title: 'Tools & Collaboration',
      description: 'Version control and everyday engineering workflow.',
      items: [{ name: 'Git & GitHub', tag: 'Version Control' }],
    },
    {
      id: 'soft-skills',
      title: 'Mindset & Soft Skills',
      description: 'How I learn, collaborate, and tackle unfamiliar problems.',
      items: [
        { name: 'Problem Solving', tag: 'Analytical' },
        { name: 'Creative Thinking', tag: 'Design' },
        { name: 'Teamwork & Collaboration', tag: 'Team' },
        { name: 'Communication Skills', tag: 'Clarity' },
        { name: 'Quick Learning', tag: 'Adaptability' },
      ],
    },
  ],

  projects: [
    {
      id: 'finsight-ai',
      title: 'FinSight AI',
      subtitle: 'AI-Powered Personal Finance Management System',
      category: 'AI & ML',
      tags: ['AI & ML', 'Python', 'Generative AI', 'Personal Finance'],
      summary:
        'An AI-powered personal finance management system built to explore intelligent expense analysis and smarter money management.',
      details:
        'FinSight AI combines software development with AI & Machine Learning concepts to help organize personal finance workflows and surface actionable insights. Source code is hosted on GitHub; add a deployed live demo URL below when ready.',
      githubUrl: 'https://github.com/Sheshadri4433/AI-.git',
      liveUrl: '', // Placeholder: add your deployed FinSight AI live URL here
      livePlaceholderText: 'Live Demo URL (Placeholder — Add deployed link)',
      accentFrom: '#38BDF8',
      accentTo: '#818CF8',
    },
    {
      id: 'booking-cancellation-tracker',
      title: 'Booking Cancellation Tracker',
      subtitle: 'Web Application for Monitoring Booking Cancellations',
      category: 'Web Development',
      tags: ['Web App', 'JavaScript', 'Full Stack', 'Render'],
      summary:
        'A practical web application for tracking and managing booking cancellations with a live deployed interface.',
      details:
        'Built and deployed online to track booking cancellation statuses cleanly. Demonstrates end-to-end web application development, deployment, and source control via GitHub.',
      githubUrl: 'https://github.com/Sheshadri4433/Booking-Tracker.git',
      liveUrl: 'https://booking-tracker-gmuk.onrender.com',
      livePlaceholderText: '',
      accentFrom: '#2DD4BF',
      accentTo: '#38BDF8',
    },
    {
      id: 'queueless-opd',
      title: 'QueueLess',
      subtitle: 'ಬೆಂಗಳೂರು OPD Token Dispatch',
      category: 'Web Development',
      tags: ['Web App', 'OPD Queue', 'Token Dispatch', 'Vercel'],
      summary:
        'OPD token dispatch web application for Bengaluru clinics and hospitals, deployed live on Vercel.',
      details:
        'QueueLess · ಬೆಂಗಳೂರು OPD Token Dispatch is a web application built for streamlined outpatient department (OPD) token dispatching. Deployed live on Vercel; add your GitHub repository URL and additional details in src/data/portfolioData.js anytime.',
      githubUrl: 'https://github.com/Sheshadri4433/queueless.git',
      githubPlaceholderText: '',
      liveUrl: 'https://client-beta-snowy-64.vercel.app',
      livePlaceholderText: '',
      accentFrom: '#F59E0B',
      accentTo: '#EC4899',
    },
    /*
     * PLACEHOLDER TEMPLATE — Copy and uncomment to add another project later:
     * {
     *   id: 'new-project-slug',
     *   title: 'Project Title (Placeholder)',
     *   subtitle: 'Short one-line subtitle',
     *   category: 'AI & ML', // or 'Web Development'
     *   tags: ['React.js', 'Python'],
     *   summary: 'Brief 1-2 sentence overview.',
     *   details: 'Detailed description shown inside the project popup modal.',
     *   githubUrl: 'https://github.com/Sheshadri4433/...',
     *   liveUrl: 'https://...',
     *   livePlaceholderText: '',
     *   accentFrom: '#A78BFA',
     *   accentTo: '#F472B6',
     * },
     */
  ],

  timeline: [
    {
      id: 'edu-bsc-aiml',
      type: 'education',
      title: "Bachelor's Degree – Artificial Intelligence & Machine Learning (AI & ML)",
      organization: 'NIAT × S-Vyasa Deemed to be University',
      period: 'Currently Pursuing – Semester 3',
      points: [
        'Developing a strong foundation in programming, AI & Machine Learning concepts, and modern web technologies.',
      ],
    },
    {
      id: 'exp-fresher-aiml',
      type: 'experience',
      title: 'Fresher | Aspiring AI & ML Developer',
      organization: 'Hands-On Projects & Self-Directed Learning',
      period: 'Present',
      points: [
        'Building practical projects to develop technical and problem-solving abilities.',
        'Exploring AI tools, software development, and emerging technologies.',
        'Continuously learning and improving through hands-on experience.',
      ],
    },
  ],

  contact: {
    // Corrected "gmai.com" -> "gmail.com" (edit here anytime)
    email: 'sheshadris4434@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sheshadri-s-5208ba375/',
    github: 'https://github.com/Sheshadri4433',
    /**
     * CONTACT FORM SETUP (Pick either Web3Forms OR Formspree):
     * Option A — Web3Forms (Fastest, no password):
     *   1. Visit https://web3forms.com/#start and enter your email (sheshadris4434@gmail.com).
     *   2. Copy the Access Key emailed to you and paste it into web3formsKey below (or VITE_WEB3FORMS_KEY).
     * Option B — Formspree:
     *   1. Create a free form at https://formspree.io and copy the Form ID (e.g. "xwkgabcd").
     *   2. Paste it into formspreeId below (or VITE_FORMSPREE_ID).
     */
    web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '7797b05e-8751-47b1-ba76-cfa07e70d607',
    formspreeId: import.meta.env.VITE_FORMSPREE_ID || '',
  },
};
