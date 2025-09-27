import {AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion';
import ArrowRightSFillIcon from '@/assets/icons/arrow-right-s-fill.svg?react';
import type React from 'react';

type SectionAccordionItemProps = {
  children: React.ReactNode;
  label: string;
  value: string;
  contentClassName?: string;
};
const SectionAccordionItem = ({children, label, value, contentClassName}: SectionAccordionItemProps) => {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className='justify-start items-center gap-1 hover:bg-theme-stroke rounded-none font-normal py-4 text-heading-foreground border-b-1 border-theme-stroke pl-6 whitespace-nowrap cursor-pointer text-base'>
        <ArrowRightSFillIcon className='size-6 duration-200' />
        <span>{label}</span>
      </AccordionTrigger>
      <AccordionContent className={`pb-3 text-base ${contentClassName}`}>{children}</AccordionContent>
    </AccordionItem>
  );
};

export default SectionAccordionItem;
