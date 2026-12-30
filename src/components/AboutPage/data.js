import websiteDesignImg from '../../assets/carousel/website-design.jpg';
import facebookAdsImg from '../../assets/carousel/facebook-ads.jpg';
import googleAdsImg from '../../assets/carousel/google-ads.jpg';
import paidAdsImg from '../../assets/carousel/paid-ads.jpg';
import socialMediaImg from '../../assets/carousel/social-media.jpg';
import gmbProfileImg from '../../assets/carousel/gmb-profile.jpg';
import videoEditingImg from '../../assets/carousel/video-editing.jpg';
import ajayImg from '../../assets/AJAY.png';
import mahaLakshmiImg from '../../assets/team/maha-lakshmi.jpg';
import habeebImg from '../../assets/HABEEB.png';
import suryaImg from '../../assets/SURYA.png';

export const ABOUT_MEDIA = {
  videoEditingImg,
  mahaLakshmiImg,
};

export const GALLERY_ITEMS = [
  { title: 'Website Design', img: websiteDesignImg },
  { title: 'Facebook Ads', img: facebookAdsImg },
  { title: 'Google Ads', img: googleAdsImg },
  { title: 'Paid Ads', img: paidAdsImg },
  { title: 'Social Media', img: socialMediaImg },
  { title: 'GMB Profile', img: gmbProfileImg },
  { title: 'Video Editing', img: videoEditingImg },
];

export const TEAM_MEMBERS = [
  { name: 'Ajay', role: 'Social Media Marketing Expert', img: ajayImg },
  { name: 'Maha Lakshmi', role: 'Meta & Google Ads Strategist CEO', img: mahaLakshmiImg },
  { name: 'Habeeb', role: 'Digital Marketing & SEO', img: habeebImg },
  { name: 'Surya', role: 'AI Creation & Video Editor', img: suryaImg },
  { name: 'Muzzamill', role: 'Web & Full Stack Developer', img: null },
];

export const STACK_GALLERY_ITEMS = [
  ...TEAM_MEMBERS,
  TEAM_MEMBERS[0],
  TEAM_MEMBERS[1],
  TEAM_MEMBERS[2],
];

export const HIGHLIGHTS = [
  {
    title: 'Results-Driven Strategies',
    desc: 'We focus on conversions, not just clicks.',
  },
  {
    title: 'Industry Experts',
    desc: 'A team of SEO, PPC, and social media specialists.',
  },
  {
    title: 'Custom Strategies',
    desc: 'Tailored solutions to fit your business needs.',
  },
  {
    title: 'Latest Marketing Trends',
    desc: 'Stay ahead of competitors with our expertise.',
  },
];

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};
