import type {ComponentType, SVGProps} from 'react';

export type SocialMediaLink = {
  to: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  className: string;
};
