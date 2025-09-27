import type {SocialMediaLink} from '../types';
import {iconClassName} from '../className';
import AppTooltip from '@/components/common/AppTooltip';

type SocialLinkProps = {
  social: SocialMediaLink;
  className?: string;
};
const SocialLink = ({social, className}: SocialLinkProps) => {
  return (
    <AppTooltip content={<p>{social.label}</p>}>
      <a
        href={social.to}
        target='_blank'
        className={`h-full aspect-square flex items-center justify-center border-r-1 border-theme-stroke group ${className}`}
      >
        <social.Icon className={`${iconClassName} ${social.className}`} />
      </a>
    </AppTooltip>
  );
};

export default SocialLink;
