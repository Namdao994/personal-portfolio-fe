import CloseLineIcon from '@/assets/icons/close-line.svg?react';
import {cn} from '@/lib/utils';
import type React from 'react';
type FilterOptionTabProps = {
  pre: React.ReactNode;
  children: React.ReactNode;
  onCloseTab: () => void;
};
const FilterOptionTab = ({pre, children, onCloseTab}: FilterOptionTabProps) => {
  const handleCloseTab = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    e.preventDefault();
    onCloseTab();
  };
  return (
    <button
      className={cn(
        'flex items-center px-2 border-r-1 border-theme-stroke hover:bg-background text-sm tracking-tighter cursor-pointer text-heading-foreground bg-background'
      )}
    >
      {pre} {children}
      <span className='ml-1 p-0.5 rounded-xl hover:bg-theme-stroke' onClick={handleCloseTab}>
        <CloseLineIcon className='size-4' />
      </span>
    </button>
  );
};

export default FilterOptionTab;
