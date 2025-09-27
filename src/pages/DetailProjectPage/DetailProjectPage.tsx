import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from '@/components/ui/resizable';
import {ScrollArea} from '@/components/ui/scroll-area';
import ActivityBarItem from '../../components/common/ActivityBarItem';
import MoreFillIcon from '@/assets/icons/more-fill.svg?react';
import ArrowLeftLineIcon from '@/assets/icons/arrow-left-line.svg?react';
import {useEffect, useRef, useState} from 'react';
import type {PanelRef} from '@/utils/types';
import {cn} from '@/lib/utils';
import {useNavigate} from 'react-router';
import MoreInfoSidebar from './widgets/MoreInfoSidebar';
import ProjectMainContent from './widgets/ProjectMainContent';
import {projects} from '@/data/mock-data';
import useBreakpoint from '@/hooks/useBreakpoints';

const DetailProjectPage = () => {
  const [activeActivityBarItem, setActiveActivityBarItem] = useState('more-detail');
  const {isMd} = useBreakpoint();
  const navigate = useNavigate();
  const activityBarItemRef = useRef<PanelRef | null>(null);
  useEffect(() => {
    if (!isMd) {
      setActiveActivityBarItem('');
    }
  }, [isMd]);
  const handleClickActivityBarItem = (value: string) => {
    setActiveActivityBarItem((prev) => (prev === value ? '' : value));
  };
  const handleBackToProject = () => {
    navigate('/projects');
  };
  return (
    <section className='flex-1 flex min-h-0'>
      <div className='h-full w-12 border-r-1 border-theme-stroke'>
        <ScrollArea className='flex flex-col h-full min-h-0 w-full items-center'>
          <ActivityBarItem
            value='back'
            active={activeActivityBarItem}
            label='Go Back'
            onClick={handleBackToProject}
            isBack
          >
            <ArrowLeftLineIcon className='size-6' />
          </ActivityBarItem>
          <ActivityBarItem
            active={activeActivityBarItem}
            value='more-detail'
            label='More Details'
            onClick={handleClickActivityBarItem}
            contentSheet={<MoreInfoSidebar project={projects[0]} />}
          >
            <MoreFillIcon className='size-6' />
          </ActivityBarItem>
        </ScrollArea>
      </div>
      <ResizablePanelGroup direction={isMd ? 'horizontal' : 'vertical'}>
        <ResizablePanel
          ref={activityBarItemRef}
          defaultSize={20}
          minSize={0}
          className={cn('h-full', activeActivityBarItem !== '' ? 'block' : 'hidden')}
          onResize={(size) => {
            if (size === 0) {
              handleClickActivityBarItem('');
              activityBarItemRef?.current?.resize(20);
            }
          }}
        >
          {activeActivityBarItem === 'more-detail' && <MoreInfoSidebar project={projects[0]} />}
        </ResizablePanel>
        <ResizableHandle
          className={cn('bg-theme-stroke', activeActivityBarItem !== '' ? 'flex' : 'hidden')}
          withHandle
        />
        <ProjectMainContent project={projects[0]} />
      </ResizablePanelGroup>
    </section>
  );
};

export default DetailProjectPage;
