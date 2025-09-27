import {ScrollArea} from '@/components/ui/scroll-area';
import ActivityBarItem from '../../components/common/ActivityBarItem';
import Filter3FillIcon from '@/assets/icons/filter-3-fill.svg?react';
import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from '@/components/ui/resizable';
import useBreakpoint from '@/hooks/useBreakpoints';
import {cn} from '@/lib/utils';
import {useEffect, useRef, useState} from 'react';
import ProjectFilter from './widgets/ProjectFilter';
import ProjectGallery from './widgets/ProjectGallery';
import type {PanelRef} from '@/utils/types';
const ProjectsPage = () => {
  const {isMd} = useBreakpoint();
  const [activeActivityBarItem, setActiveActivityBarItem] = useState('filter');
  const activityBarItemRef = useRef<PanelRef | null>(null);
  const handleClickActivityBarItem = (value: string) => {
    setActiveActivityBarItem((prev) => (prev === value ? '' : value));
  };
  useEffect(() => {
    if (!isMd) {
      setActiveActivityBarItem('');
    }
  }, [isMd]);
  return (
    <section className='flex-1 flex min-h-0'>
      <div className='h-full w-12'>
        <ScrollArea className='flex flex-col h-full min-h-0 w-full border-r-1 items-center'>
          <ActivityBarItem
            active={activeActivityBarItem}
            value='filter'
            label='Filter'
            onClick={handleClickActivityBarItem}
            contentSheet={<ProjectFilter />}
          >
            <Filter3FillIcon className='size-6' />
          </ActivityBarItem>
        </ScrollArea>
      </div>
      <ResizablePanelGroup direction={isMd ? 'horizontal' : 'vertical'} className='w-full h-full'>
        {/* ExplorerSidebar */}
        <ResizablePanel
          ref={activityBarItemRef}
          defaultSize={15}
          minSize={0}
          className={cn('h-full', activeActivityBarItem !== '' ? 'block' : 'hidden')}
          onResize={(size) => {
            if (size === 0) {
              handleClickActivityBarItem('');
              activityBarItemRef?.current?.resize(15);
            }
          }}
        >
          {/* Lọc các danh sách project */}
          {activeActivityBarItem == 'filter' && <ProjectFilter />}
        </ResizablePanel>
        <ResizableHandle
          className={cn('bg-theme-stroke', activeActivityBarItem !== '' ? 'flex' : 'hidden')}
          withHandle
        />
        {/* Hiển thị các danh sách project */}
        <ProjectGallery />
      </ResizablePanelGroup>
    </section>
  );
};

export default ProjectsPage;
