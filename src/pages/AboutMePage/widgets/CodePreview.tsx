import JsxParser from 'react-jsx-parser';
import AppWindowBookmarkIcon from '@/assets/icons/app-window-bookmark.svg?react';
import CalendarDateIcon from '@/assets/icons/calendar-date.svg?react';
import BookmarkDocumentIcon from '@/assets/icons/bookmarks-document.svg?react';
import RatingStarIcon from '@/assets/icons/rating-star.svg?react';
import ReactjsIcon from '@/assets/icons/reactjs.svg?react';
import ExpressJSIcon from '@/assets/icons/express.svg?react';
import JavaScriptIcon from '@/assets/icons/javascript.svg?react';
import TypeScriptIcon from '@/assets/icons/typescript.svg?react';
import TailwindCSSIcon from '@/assets/icons/tailwind.svg?react';
import NodeJSIcon from '@/assets/icons/nodejswithbg.svg?react';
import MySqlIcon from '@/assets/icons/mysql-with-bg.svg?react';
import HouseChimneyIcon from '@/assets/icons/house-chimney.svg?react';
import MongoDBIcon from '@/assets/icons/mongodbwithbg.svg?react';

import TechTooltip from '../components/TechTooltip';
import InfoItem from '../components/InfoItem';
import ExperienceItem from '../components/ExperienceItem';
import {useTranslation} from 'react-i18next';

type CodePreviewProps = {
  jsxString: string;
};

// Helper: wrapper để giữ props SVG
const wrapIcon =
  (Icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>) => (props: React.SVGProps<SVGSVGElement>) =>
    <Icon {...props} />;

const components = {
  // Icons
  AppWindowBookmarkIcon: wrapIcon(AppWindowBookmarkIcon),
  CalendarDateIcon: wrapIcon(CalendarDateIcon),
  BookmarkDocumentIcon: wrapIcon(BookmarkDocumentIcon),
  RatingStarIcon: wrapIcon(RatingStarIcon),
  ReactjsIcon: wrapIcon(ReactjsIcon),
  ExpressJSIcon: wrapIcon(ExpressJSIcon),
  JavaScriptIcon: wrapIcon(JavaScriptIcon),
  TypeScriptIcon: wrapIcon(TypeScriptIcon),
  TailwindCSSIcon: wrapIcon(TailwindCSSIcon),
  NodeJSIcon: wrapIcon(NodeJSIcon),
  MySqlIcon: wrapIcon(MySqlIcon),
  HouseChimneyIcon: wrapIcon(HouseChimneyIcon),
  MongoDBIcon: wrapIcon(MongoDBIcon),

  // Other components
  TechTooltip,
  InfoItem,
  ExperienceItem,
};

const CodePreview = ({jsxString}: CodePreviewProps) => {
  const {t} = useTranslation('about-me');
  const certificates = t('bio.content.certificates.degree', {returnObjects: true}) as string[];
  const experiences = t('bio.content.experiences.items', {returnObjects: true}) as {
    position: string;
    time: string;
    company: string;
    descriptions: string[];
  }[];
  return <JsxParser jsx={jsxString} bindings={{t, certificates, experiences}} components={components} />;
};

export default CodePreview;
