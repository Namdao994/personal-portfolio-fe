import {cn} from '@/lib/utils';
import type React from 'react';

type TechBadgeProps = {
  icon: React.ReactNode;
  label: string;
  className?: string;
};
const TechBadge = ({icon, label, className}: TechBadgeProps) => {
  return (
    <div className={cn('flex items-center gap-1 rounded-md py-1 px-3 bg-background-button', className)}>
      {icon}
      <p className='text-heading-foreground text-sm'>{label}</p>
    </div>
  );
};

export default TechBadge;
