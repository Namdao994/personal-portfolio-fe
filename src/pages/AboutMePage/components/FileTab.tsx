import {useAppSelector} from '@/app/hooks';
import CloseLineIcon from '@/assets/icons/close-line.svg?react';
import {cn} from '@/lib/utils';
import type React from 'react';
type FileTabProps = {
  pre: React.ReactNode;
  children: React.ReactNode;
  value: string;
  onCloseTab: () => void;
  onClickTab: () => void;
};
const FileTab = ({pre, children, value, onClickTab, onCloseTab}: FileTabProps) => {
  const activeFile = useAppSelector((state) => state.portfolioFile.file);
  const valueTitle = (activeFile?.title || '').split('.')[0].toLowerCase();
  const handleCloseTab = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.stopPropagation();
    e.preventDefault();
    onCloseTab();
  };
  return (
    <button
      className={cn(
        'flex items-center px-2 border-r-1 border-theme-stroke hover:bg-background text-sm tracking-tighter cursor-pointer',
        valueTitle === value ? 'text-heading-foreground bg-background' : ''
      )}
      onClick={onClickTab}
    >
      {pre} {children}
      <span className='ml-1 p-0.5 rounded-xl hover:bg-theme-stroke' onClick={handleCloseTab}>
        <CloseLineIcon className='size-4' />
      </span>
    </button>
  );
};

export default FileTab;
