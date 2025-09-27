import {Button} from '@/components/ui/button';
import useBreakpoint from '@/hooks/useBreakpoints';
import {cn} from '@/lib/utils';
import React from 'react';

type ButtonCardType = React.ComponentProps<typeof Button> & {
  icon: React.ReactNode;
  isActive?: boolean;
  activeClassName?: string;
  className?: string;
};
const ButtonCard = ({icon, children, isActive = false, activeClassName, className, ...rest}: ButtonCardType) => {
  const {isSm} = useBreakpoint();
  return (
    <Button
      className={cn(
        'gap-1 bg-background-button text-heading-foreground hover:bg-primary-background hover:text-theme-backdrop cursor-pointer btn-interactive text-sm ',
        className,
        isActive && activeClassName
      )}
      {...rest}
      size={isSm ? 'default' : 'sm'}
    >
      {isSm && icon}
      {children}
    </Button>
  );
};

export default ButtonCard;
