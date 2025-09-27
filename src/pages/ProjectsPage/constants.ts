import ReactIcon from '@/assets/icons/react.svg?react';
import ExpressIcon from '@/assets/icons/ex.svg?react';
import VueIcon from '@/assets/icons/vue.svg?react';
import AngularIcon from '@/assets/icons/angular.svg?react';
import NodeJSIcon from '@/assets/icons/nodejs.svg?react';
import NestJSIcon from '@/assets/icons/nest.svg?react';
import TailwindCSSIcon from '@/assets/icons/tailwindcss.svg?react';
import BootstrapIcon from '@/assets/icons/bootstrap.svg?react';
import MongoDBIcon from '@/assets/icons/mongodb.svg?react';
import MySQLIcon from '@/assets/icons/mysql.svg?react';
import PostgreSQLIcon from '@/assets/icons/postgresql.svg?react';

import GlobalLineIcon from '@/assets/icons/global-line.svg?react';
import EditLineIcon from '@/assets/icons/edit-line.svg?react';
import Lock2LineIcon from '@/assets/icons/lock-2-line.svg?react';

// Frontend
export const FE_TECH_STACK_OPTIONS = [
  {id: 'react', label: 'React'},
  {id: 'vue', label: 'Vue'},
  {id: 'angular', label: 'Angular'},
];

// Backend
export const BE_TECH_STACK_OPTIONS = [
  {id: 'express', label: 'Express'},
  {id: 'nest', label: 'NestJS'},
  {id: 'nodejs', label: 'NodeJS'},
];

// Database
export const DB_TECH_STACK_OPTIONS = [
  {id: 'mysql', label: 'MySQL'},
  {id: 'postgresql', label: 'PostgreSQL'},
  {id: 'mongodb', label: 'MongoDB'},
];

// Styling
export const STYLE_TECH_STACK_OPTIONS = [
  {id: 'tailwindcss', label: 'TailwindCSS'},
  {id: 'bootstrap', label: 'Bootstrap'},
];

export const TECH_STACK_ICON_MAP: Record<string, React.ComponentType<{className?: string}>> = {
  react: ReactIcon,
  vue: VueIcon,
  angular: AngularIcon,
  express: ExpressIcon,
  nest: NestJSIcon,
  nodejs: NodeJSIcon,
  tailwindcss: TailwindCSSIcon,
  bootstrap: BootstrapIcon,
  mongodb: MongoDBIcon,
  mysql: MySQLIcon,
  postgresql: PostgreSQLIcon,
} as const;

export const TECH_STACK_GROUPS = [
  {id: 'frontend', label: 'front-end', options: FE_TECH_STACK_OPTIONS},
  {id: 'backend', label: 'back-end', options: BE_TECH_STACK_OPTIONS},
  {id: 'style', label: 'styling', options: STYLE_TECH_STACK_OPTIONS},
  {id: 'db', label: 'database', options: DB_TECH_STACK_OPTIONS},
] as const;

export const ICON_ROLE_MAP = {
  user: GlobalLineIcon,
  editor: EditLineIcon,
  admin: Lock2LineIcon,
};
