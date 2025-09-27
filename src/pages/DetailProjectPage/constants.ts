import HourGlassIcon from '@/assets/icons/hourglass-fill.svg?react';
import TimeLineIcon from '@/assets/icons/time-line.svg?react';
import GroupLineIcon from '@/assets/icons/group-line.svg?react';
import GlobalLineIcon from '@/assets/icons/global-line.svg?react';
import PriceTag3LineIcon from '@/assets/icons/price-tag-3-line.svg?react';
import ReactIcon from '@/assets/icons/react.svg?react';
import ExpressIcon from '@/assets/icons/ex.svg?react';
import VueIcon from '@/assets/icons/vue.svg?react';
import AngularIcon from '@/assets/icons/angular.svg?react';
import NodeJSIcon from '@/assets/icons/nodejs.svg?react';
import NestJSIcon from '@/assets/icons/nest.svg?react';
import TailwindCSSIcon from '@/assets/icons/tailwindcss.svg?react';
import BootstrapIcon from '@/assets/icons/bootstrap.svg?react';
import MongoDBIcon from '@/assets/icons/mongodb.svg?react';
export const META_DATA_ICON_MAP = {
  status: {
    icon: HourGlassIcon,
    label: 'Status',
  },
  duration: {
    icon: TimeLineIcon,
    label: 'Duration',
  },
  contributors: {
    icon: GroupLineIcon,
    label: 'Contributors',
  },
  domain: {
    icon: GlobalLineIcon,
    label: 'Domain',
  },
  category: {
    icon: PriceTag3LineIcon,
    label: 'Category',
  },
} as const;

export const TECH_STACK_ICON_MAP = {
  react: {
    icon: ReactIcon,
    label: 'React',
  },
  vue: {
    icon: VueIcon,
    label: 'Vue',
  },
  angular: {
    icon: AngularIcon,
    label: 'Angular',
  },
  nodejs: {
    icon: NodeJSIcon,
    label: 'Node.js',
  },
  express: {
    icon: ExpressIcon,
    label: 'Express',
  },
  nestjs: {
    icon: NestJSIcon,
    label: 'NestJS',
  },
  tailwindcss: {
    icon: TailwindCSSIcon,
    label: 'Tailwind CSS',
  },
  bootstrap: {
    icon: BootstrapIcon,
    label: 'Bootstrap',
  },
  mongodb: {
    icon: MongoDBIcon,
    label: 'MongoDB',
  },
} as const;
