import {ScrollArea} from '@/components/ui/scroll-area';
import ProjectCard from './ProjectCard';
import {projects} from '@/data/mock-data';
import {ResizablePanel} from '@/components/ui/resizable';
import {useRef, useState} from 'react';
import {cn} from '@/lib/utils';
import useBreakpoint from '@/hooks/useBreakpoints';
import FilterTabbar from './FilterTabbar';
type PanelSizeState = 'small' | 'expanded';
const ProjectGallery = () => {
  const {isLg, is2xl} = useBreakpoint();
  const [panelSizeState, setPanelSizeState] = useState<PanelSizeState>('expanded');
  const prevPanelStateRef = useRef<PanelSizeState>('expanded');
  const handlePanelResizeThreshold = (size: number) => {
    let threshold: number;

    if (!isLg) {
      threshold = 90;
    } else if (!is2xl) {
      threshold = 80;
    } else {
      threshold = 65;
    }

    const sizeState: PanelSizeState = size < threshold ? 'small' : 'expanded';
    if (prevPanelStateRef.current !== sizeState) {
      setPanelSizeState(sizeState);
      prevPanelStateRef.current = sizeState;
    }
  };
  console.log('panelSizeState', panelSizeState);
  return (
    <ResizablePanel
      defaultSize={85}
      minSize={70}
      className='h-full flex flex-col'
      onResize={handlePanelResizeThreshold}
    >
      {/* Tab bar include the filter */}
      <FilterTabbar />
      {/* projects */}
      <ScrollArea className='h-full w-full'>
        <div
          className={cn(
            'h-full w-full flex flex-wrap gap-10 sm:gap-5 lg:gap-10 my-10 px-3 lg:px-5',
            panelSizeState === 'small' ? 'justify-center' : 'justify-center md:justify-start'
          )}
        >
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} idx={idx + 1} project={project} />
          ))}
        </div>
      </ScrollArea>
    </ResizablePanel>
  );
};

export default ProjectGallery;
