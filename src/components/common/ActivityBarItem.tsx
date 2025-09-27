import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from '@/components/ui/sheet';
import {Tooltip, TooltipContent, TooltipTrigger} from '@/components/ui/tooltip';
import useBreakpoint from '@/hooks/useBreakpoints';
import {cn} from '@/lib/utils';
import type React from 'react';
import {ScrollArea, ScrollBar} from '@/components/ui/scroll-area';
import {useAppDispatch, useAppSelector} from '@/app/hooks';
import {closeSidebarSheet, openSidebarSheet} from '@/features/components/sidebarSheetSlice';

type ActivityBarItemProps = {
  children: React.ReactNode;
  active: string;
  value: string;
  contentSheet?: React.ReactElement;
  onClick: (value: string) => void;
  label: string;
  isBack?: boolean;
};
type ButtonProps = {
  active?: string;
  value?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;
const Button = ({active = '', value = '', children, ...props}: ButtonProps) => {
  return (
    <button
      className={cn(
        'w-full aspect-square flex items-center justify-center border-l-2 pr-[2px] cursor-pointer hover:bg-theme-stroke',
        active === value ? 'border-l-primary text-primary' : 'border-l-transparent'
      )}
      {...props}
    >
      {children}
    </button>
  );
};

const ActivityBarItem = ({
  children,
  active,
  value,
  label,
  contentSheet,
  isBack = false,
  onClick,
}: ActivityBarItemProps) => {
  const {isMd} = useBreakpoint();
  const sheetOpen = useAppSelector((state) => state.sidebarSheet.open);
  const dispatch = useAppDispatch();
  // dưới md thì return cái sheet mở từ bên trái
  if (!isMd && !isBack) {
    return (
      <Sheet
        open={sheetOpen}
        onOpenChange={(open) => (open ? dispatch(openSidebarSheet()) : dispatch(closeSidebarSheet()))}
      >
        <SheetTrigger asChild>
          <Button active={active} value={value}>
            {children}
          </Button>
        </SheetTrigger>
        <SheetContent side='left' className='gap-0'>
          <SheetHeader className='border-b border-theme-stroke'>
            <SheetTitle>{label}</SheetTitle>
          </SheetHeader>
          <ScrollArea className='h-full min-h-0 px-4'>
            {contentSheet}
            <ScrollBar orientation='vertical' />
          </ScrollArea>
        </SheetContent>
      </Sheet>
    );
  }
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button onClick={() => onClick(value)} active={active} value={value}>
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent side='right'>
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default ActivityBarItem;
