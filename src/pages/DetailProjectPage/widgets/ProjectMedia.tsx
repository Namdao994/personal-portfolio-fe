import MediaPreview from '@/widgets/common/MediaPreview';
import type {Project} from '@/utils/types';
import {cn} from '@/lib/utils';
import useBreakpoint from '@/hooks/useBreakpoints';
import {ScrollArea, ScrollBar} from '@/components/ui/scroll-area';
import React, {useRef} from 'react';
import CarouselNavButton from '../components/CarouselNavButton';
type SecondaryMediaContainerType = {
  children: React.ReactNode;
  isPanelExpanded: boolean;
};
type ProjectMediaType = {
  project: Project;
  className?: string;
  isPanelExpanded: boolean;
};

const SecondaryMediaContainer = ({children, isPanelExpanded}: SecondaryMediaContainerType) => {
  const {isLg} = useBreakpoint();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  return (
    <>
      {isLg && isPanelExpanded && <div className='grid grid-cols-3 gap-2 lg:pt-2'>{children}</div>}
      {(!isLg || !isPanelExpanded) && (
        <div className='flex'>
          <CarouselNavButton direction='left' scrollAreaRef={scrollAreaRef} />
          <ScrollArea className='w-full min-w-0 -mx-10' ref={scrollAreaRef}>
            <div className='flex items-center gap-2 min-w-0'>
              {React.Children.map(children, (child, idx) => {
                const total = React.Children.count(children);
                return (
                  <div
                    className={cn(
                      'max-w-50 sm:max-w-70 shrink-0',
                      idx === 0 ? 'max-w-60 sm:max-w-80 pl-10' : '',
                      idx === total - 1 ? 'max-w-60 sm:max-w-80 pr-10' : ''
                    )}
                  >
                    {child}
                  </div>
                );
              })}
            </div>
            <ScrollBar orientation='horizontal' className='mx-10' />
          </ScrollArea>
          <CarouselNavButton direction='right' scrollAreaRef={scrollAreaRef} />
        </div>
      )}
    </>
  );
};

const ProjectMedia = ({project, className, isPanelExpanded}: ProjectMediaType) => {
  const {isLg} = useBreakpoint();
  return (
    <div className={cn(isLg ? 'flex-1' : '', className)}>
      {/* Main video */}
      {isLg && isPanelExpanded && (
        <MediaPreview
          content={
            <video
              disablePictureInPicture
              controls
              autoPlay
              muted
              loop
              poster={project.videos[0].poster}
              className='block w-full h-full object-contain'
            >
              <source src={project.videos[0].link} type='video/mp4' />
            </video>
          }
          className='border-2 border-theme-stroke rounded-2xl overflow-hidden'
        >
          <img src={project.videos[0].poster} alt='demo' className='w-full h-100 object-cover' />
        </MediaPreview>
      )}
      {/* resolve the case is that lower isLg */}

      <SecondaryMediaContainer isPanelExpanded={isPanelExpanded}>
        {/* Videos */}
        {project.videos.map((vid, index) => {
          if (index === 0 && isLg && isPanelExpanded) return null;
          return (
            <MediaPreview
              key={vid.poster}
              className='border-2 border-theme-stroke rounded-2xl overflow-hidden'
              content={
                <video
                  disablePictureInPicture
                  controls
                  autoPlay
                  muted
                  loop
                  poster={vid.poster}
                  className='block w-full h-full object-contain'
                >
                  <source src={vid.link} type='video/mp4' />
                </video>
              }
            >
              <img src={vid.poster} alt={vid.poster} className='w-full h-35 xs:h-40 sm:h-50 object-cover' />
            </MediaPreview>
          );
        })}
        {/* Images */}
        {project.imgs.map((img) => (
          <MediaPreview
            key={img}
            className='border-2 border-theme-stroke rounded-2xl overflow-hidden'
            content={<img src={img} alt={img} className='block w-full h-full object-contain' />}
          >
            <img src={img} alt={img} className='w-full h-35 xs:h-40 sm:h-50 object-cover' />
          </MediaPreview>
        ))}
      </SecondaryMediaContainer>
    </div>
  );
};

export default ProjectMedia;
