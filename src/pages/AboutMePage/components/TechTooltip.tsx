import AppTooltip from '@/components/common/AppTooltip';
import React from 'react';
import {cn} from '@/lib/utils';
type TechTooltipProps = {
  children?: React.ReactNode;
  content?: React.ReactNode;
  bgBlurColor?: string;
};
const TechTooltip = ({
  children = <button>trigger here</button>,
  content = <p>content here</p>,
  bgBlurColor = 'bg-amber-300',
}: TechTooltipProps) => {
  return (
    <AppTooltip content={content}>
      <div className='group relative rounded-xl p-2 transition-all duration-500 ease-in-out hover:-translate-y-2 hover:scale-110 '>
        <div
          className={cn(
            'absolute m-auto inset-0 w-2/3 aspect-square blur-lg scale-105 hidden group-hover:block transition-opacity duration-500 ease-in-out animate-fade-loop',
            bgBlurColor
          )}
        ></div>
        <div className='relative'>{children}</div>
      </div>
    </AppTooltip>
  );
};

export default TechTooltip;
