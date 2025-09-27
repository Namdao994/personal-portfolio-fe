import YoutubeFillIcon from '@/assets/icons/youtube-fill.svg?react';
import FacebookCircleFill from '@/assets/icons/facebook-circle-fill.svg?react';
import InstagramFillIcon from '@/assets/icons/instagram-fill.svg?react';
import XFillIcon from '@/assets/icons/x-fill.svg?react';
import LinkedInBoxIcon from '@/assets/icons/linkedin-box-fill.svg?react';
import GithubIcon from '@/assets/icons/github-fill.svg?react';

export const LINK_ICONS: Record<string, React.ComponentType<{className?: string}>> = {
  youtube: YoutubeFillIcon,
  facebook: FacebookCircleFill,
  instagram: InstagramFillIcon,
  x: XFillIcon,
  linkedin: LinkedInBoxIcon,
  github: GithubIcon,
};

export const EXTERNAL_LINKS = [
  {key: 'youtube', label: 'YouTube', link: ''},
  {key: 'facebook', label: 'Facebook', link: ''},
  {key: 'instagram', label: 'Instagram', link: ''},
  {key: 'x', label: 'X', link: ''},
  {key: 'linkedin', label: 'LinkedIn', link: ''},
  {key: 'github', label: 'GitHub', link: ''},
  {key: 'devto', label: 'Dev.to', link: ''},
];
