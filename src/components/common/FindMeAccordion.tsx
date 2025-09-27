import SectionAccordionItem from './SectionAccordionItem';
import ContactLink from './ContactLink';
import {EXTERNAL_LINKS, LINK_ICONS} from '@/utils/externalLink';
import ExternalLinkFillIcon from '@/assets/icons/external-link-fill.svg?react';

const FindMeAccordion = () => {
  return (
    <SectionAccordionItem value='find-me-also-in' label='find-me-also-in' contentClassName='flex flex-col mt-2'>
      {EXTERNAL_LINKS.map(({key, label, link}) => {
        const Icon = LINK_ICONS[key] ?? ExternalLinkFillIcon;
        return <ContactLink key={key} icon={<Icon className='size-4' />} content={label} href={link} />;
      })}
    </SectionAccordionItem>
  );
};

export default FindMeAccordion;
