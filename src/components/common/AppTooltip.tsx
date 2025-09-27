import {Tooltip, TooltipContent, TooltipTrigger} from '@/components/ui/tooltip';
import {memo} from 'react';

type AppTooltipProps = {
  children: React.ReactNode;
  content: React.ReactNode;
  side?: 'bottom' | 'left' | 'right' | 'top';
  contentClassName?: string;
  asChild?: boolean;
};

const AppTooltip = ({children, content, side = 'top', contentClassName, asChild = true}: AppTooltipProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild={asChild}>{children}</TooltipTrigger>
      <TooltipContent side={side} className={contentClassName}>
        {content}
      </TooltipContent>
    </Tooltip>
  );
};

export default memo(AppTooltip);
