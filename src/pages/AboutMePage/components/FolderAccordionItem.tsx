import {AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion';
import FolderFillIcon from '@/assets/icons/folder-fill.svg?react';
import FolderOpenFillIcon from '@/assets/icons/folder-open-fill.svg?react';
import ArrowRightSLineIcon from '@/assets/icons/arrow-right-s-line.svg?react';
import type React from 'react';
type FolderAccordionItemProps = {
  openItems: string[];
  value: string;
  color: string;
  label: string;
  children: React.ReactNode;
};
const FolderAccordionItem = ({openItems, value, color, label, children}: FolderAccordionItemProps) => {
  const isOpen = openItems.includes(value);
  return (
    <AccordionItem value={value} className='border-none'>
      <AccordionTrigger
        className={`justify-start items-center gap-1 hover:bg-theme-stroke rounded-none text-md py-1 pl-6 font-normal tracking-widest cursor-pointer text-base ${
          isOpen ? 'text-heading-foreground' : ''
        } `}
      >
        <ArrowRightSLineIcon className='size-5 duration-200' />
        <div className='flex items-center gap-1'>
          {isOpen ? (
            <FolderOpenFillIcon className={`size-4 duration-200 ${color}`} />
          ) : (
            <FolderFillIcon className={`size-4 duration-200 ${color}`} />
          )}
          <span className='mt-[3px]'>{label}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className='pb-0.5 text-base'>{children}</AccordionContent>
    </AccordionItem>
  );
};

export default FolderAccordionItem;
