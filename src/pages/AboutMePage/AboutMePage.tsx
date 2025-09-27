import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from '@/components/ui/resizable';
import FileCodeLineIcon from '@/assets/icons/file-code-line.svg?react';
import ExplorerSidebar from './widgets/ExplorerSidebar';
import {ScrollArea} from '@/components/ui/scroll-area';
import ActivityBarItem from '../../components/common/ActivityBarItem';
import {useEffect, useRef, useState} from 'react';
import {cn} from '@/lib/utils';
import WorkspacePanel from './widgets/WorkspacePanel';
import useBreakpoint from '@/hooks/useBreakpoints';
import type {PanelRef} from '@/utils/types';
const AboutMePage = () => {
  const {isMd} = useBreakpoint();
  const [activeActivityBarItem, setActiveActivityBarItem] = useState('files');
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
            value='files'
            label='Files'
            onClick={handleClickActivityBarItem}
            contentSheet={<ExplorerSidebar />}
          >
            <FileCodeLineIcon className='size-6' />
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
          {activeActivityBarItem === 'files' && (
            <ScrollArea className='h-full min-h-0'>
              <ExplorerSidebar />
            </ScrollArea>
          )}
        </ResizablePanel>
        <ResizableHandle
          className={cn('bg-theme-stroke', activeActivityBarItem !== '' ? 'flex' : 'hidden')}
          withHandle
        />
        <ResizablePanel defaultSize={85} minSize={50} className='h-full flex flex-col'>
          {/* Panel bên phải để có thể hiển thị bật file hoặc bật file */}
          <WorkspacePanel />
        </ResizablePanel>
      </ResizablePanelGroup>
    </section>
  );
};

export default AboutMePage;
