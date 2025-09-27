import ArrowLeftWideFillIcon from '@/assets/icons/arrow-left-wide-fill.svg?react';
import ArrowRightWideFillIcon from '@/assets/icons/arrow-right-wide-fill.svg?react';
import {cn} from '@/lib/utils';
import type React from 'react';
import {useRef} from 'react';
type CarouselNavButtonProps = {
  direction: 'left' | 'right';
  scrollAreaRef: React.RefObject<HTMLDivElement | null>;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;
const CarouselNavButton = ({direction, scrollAreaRef, ...props}: CarouselNavButtonProps) => {
  const Icon = direction === 'left' ? ArrowLeftWideFillIcon : ArrowRightWideFillIcon;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isHolding = useRef(false);

  const scrollOnce = () => {
    if (!scrollAreaRef.current) return;
    const amount = direction === 'left' ? -200 : 200;
    scrollAreaRef.current.scrollBy({left: amount, behavior: 'smooth'});
  };

  const startScroll = () => {
    if (!scrollAreaRef.current) return;
    const amount = direction === 'left' ? -15 : 15;
    intervalRef.current = setInterval(() => {
      scrollAreaRef.current?.scrollBy({left: amount, behavior: 'auto'});
    }, 20);
  };
  const handleMouseDown = () => {
    isHolding.current = false;

    // nếu giữ >200ms thì bắt đầu auto-scroll
    timeoutRef.current = setTimeout(() => {
      isHolding.current = true;
      startScroll();
    }, 400);
  };

  const handleMouseUp = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (!isHolding.current) {
      scrollOnce();
    }
  };

  return (
    <button
      className={cn(
        'w-7 md:w-10 flex items-center justify-center bg-transparent backdrop-blur-xs rounded-sm relative z-10 cursor-pointer my-0.5 transition-all duration-300 hover:bg-white/10 hover:backdrop-blur-sm',
        direction === 'left' ? 'mr-2' : 'mr-3'
      )}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      {...props}
    >
      <Icon className='size-7 md:size-10 text-heading-foreground' />
    </button>
  );
};

export default CarouselNavButton;
