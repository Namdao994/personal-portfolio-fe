import {useAppDispatch} from '@/app/hooks';
import {closeSidebarSheet} from '@/features/components/sidebarSheetSlice';
import useBreakpoint from '@/hooks/useBreakpoints';
import {cn} from '@/lib/utils';
import React from 'react';

type ButtonTriggerFileProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  onClick?: () => void;
};
const ButtonTriggerFile = ({icon, label, value, onClick}: ButtonTriggerFileProps) => {
  const dispatch = useAppDispatch();
  const {isMd} = useBreakpoint();
  const handleClick = () => {
    if (!isMd) dispatch(closeSidebarSheet());
    if (onClick) onClick();
  };
  return (
    <button
      className={cn(
        'flex items-center gap-1 cursor-pointer w-full pl-12 hover:bg-theme-stroke transition-all duration-300 py-0.5',
        label === value ? 'text-heading-foreground bg-theme-stroke' : ''
      )}
      onClick={handleClick}
    >
      {icon}
      {label}
    </button>
  );
};

export default ButtonTriggerFile;
