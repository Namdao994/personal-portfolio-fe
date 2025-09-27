import {cn} from '@/lib/utils';
import type {ReactNode} from 'react';

type InfoItemTypes = {
  icon?: ReactNode; 
  text?: string;
  textClassName?: string;
  showDot?: boolean;
};

const InfoItem = ({icon, text = 'text here', textClassName, showDot = true}: InfoItemTypes) => {
  return (
    <p className='flex items-start gap-2 text-heading-foreground'>
      {showDot && <span className='w-1.5 h-1.5 bg-white rounded-full inline-block mt-2.5 flex-shrink-0'></span>}
      <span className={cn(textClassName)}>
        {icon && <span className='float-left mr-1.5 h-6 w-6'>{icon}</span>}
        {text}
      </span>
    </p>
  );
};

export default InfoItem;
