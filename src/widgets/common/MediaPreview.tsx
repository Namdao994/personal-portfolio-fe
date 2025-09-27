import {Dialog, DialogContent, DialogTitle, DialogTrigger} from '@/components/ui/dialog';
import EyeLineIcon from '@/assets/icons/eye-line.svg?react';
import {VisuallyHidden} from '@radix-ui/react-visually-hidden';
import {cn} from '@/lib/utils';
import React, {useState} from 'react';
type MediaPreviewProps = {
  children: React.ReactNode;
  content: React.ReactNode;
  className?: string;
};
const MediaPreview = ({children, content, className}: MediaPreviewProps) => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className={cn('relative cursor-pointer', className)}>
          {children}
          <div className='absolute inset-0 bg-background/50 opacity-0 hover:opacity-100 transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-1 text-heading-foreground select-none'>
            <EyeLineIcon className='size-5' />
            <p>Preview</p>
          </div>
        </div>
      </DialogTrigger>

      <DialogContent
        className='max-w-none lg:max-w-none sm:max-w-none w-[90vw] sm:w-[80vw] xl:w-[65vw] 2xl:w-[60vw] p-0 border-none shadow-none bg-transparent rounded-none focus-visible:ring-0 focus:outline-none'
        aria-describedby={undefined}
        showCloseButton={false}
      >
        <VisuallyHidden>
          <DialogTitle>Image preview</DialogTitle>
        </VisuallyHidden>
        {open && content}
      </DialogContent>
    </Dialog>
  );
};

export default MediaPreview;
