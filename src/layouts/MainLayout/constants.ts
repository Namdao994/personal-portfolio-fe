import FacebookIcon from '@/assets/icons/facebook-circle-fill.svg?react';
import InstagramIcon from '@/assets/icons/instagram-fill.svg?react';
import LinkedInIcon from '@/assets/icons/linkedin-box-fill.svg?react';
import VIEFlag from '@/assets/icons/vie-flag.svg?react';
import ENGFlag from '@/assets/icons/eng-flag.svg?react';
import JPNFlag from '@/assets/icons/jpn-flag.svg?react';
import type {SocialMediaLink} from './types';
export const screenList = [
  {
    to: '/',
    label: 'hello',
  },
  {
    to: '/about-me',
    label: 'about-me',
  },
  {
    to: '/projects',
    label: 'projects',
  },
  {
    to: '/contact-me',
    label: 'contact-me',
  },
];
export const socialMediaList: SocialMediaLink[] = [
  {
    to: 'https://facebook.com',
    Icon: FacebookIcon,
    label: 'Facebook',
    className: 'group-hover:text-icon-facebook-foreground',
  },
  {
    to: 'https://instagram.com',
    Icon: InstagramIcon,
    label: 'Instagram',
    className: 'group-hover:text-icon-instagram-foreground',
  },
  {
    to: 'https://linkedin.com',
    Icon: LinkedInIcon,
    label: 'LinkedIn',
    className: 'group-hover:text-icon-linkedin-foreground',
  },
];

export const languages = [
  {
    value: 'vi',
    label: 'Tiếng Việt',
  },
  {
    value: 'en',
    label: 'English',
  },
  {
    value: 'ja',
    label: '日本語',
  },
] as const;

// type union: "vi" | "en" | "jp"
type LanguageValue = (typeof languages)[number]['value'];

export const iconLanguages: Record<LanguageValue, React.FC<React.SVGProps<SVGSVGElement>>> = {
  vi: VIEFlag,
  en: ENGFlag,
  ja: JPNFlag,
};
export const defaultLang = {value: 'en', label: 'English'} as const;
