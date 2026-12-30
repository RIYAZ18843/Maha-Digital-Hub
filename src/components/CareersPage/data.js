import socialMediaImg from '../../assets/carousel/social-media.jpg';

export const CAREERS_MEDIA = {
  socialMediaImg,
};

export const JOB_OPENINGS = [
  {
    title: 'Website Design & Development Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Learn and build modern, mobile-responsive websites and e-commerce storefronts with React, Tailwind CSS, and clean UI/UX principles. You will assist our web team with real client landing pages, speed optimization, and live launches.',
  },
  {
    title: 'Meta & Google Ads Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Gain hands-on experience setting up Facebook, Instagram, and Google Search ad campaigns. You will help research keywords, test ad creatives, monitor daily budgets, and track lead conversions for Maha Digital Hub clients.',
  },
  {
    title: 'Social Media & Reels Video Editing Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Work with our creative team on monthly content calendars, 20-post brand grids, AI-assisted videos, and short-form Instagram Reels editing. Ideal for creative learners passionate about visual storytelling and social growth.',
  },
  {
    title: 'SEO & Google My Business Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Assist with on-page SEO audits, local keyword research, and Google My Business profile optimization to help local businesses rank higher on Google Search and Maps.',
  },
];

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};
