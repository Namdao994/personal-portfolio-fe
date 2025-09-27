import {ScrollArea} from '@/components/ui/scroll-area';
import useBreakpoint from '@/hooks/useBreakpoints';
import type {PanelRef} from '@/utils/types';
import {useEffect, useRef, useState} from 'react';
import ActivityBarItem from '../../components/common/ActivityBarItem';
import ProfileLineIcon from '@/assets/icons/profile-line.svg?react';
import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from '@/components/ui/resizable';
import {cn} from '@/lib/utils';
import ProfileSidebar from './widgets/ProfileSidebar';
import ContactWorkspacePanel from './widgets/ContactWorkspacePanel';
const ContactMePage = () => {
  const {isMd} = useBreakpoint();
  const [activeActivityBarItem, setActiveActivityBarItem] = useState('profile');
  useEffect(() => {
    if (!isMd) {
      setActiveActivityBarItem('');
    }
  }, [isMd]);
  const activityBarItemRef = useRef<PanelRef | null>(null);
  const handleClickActivityBarItem = (value: string) => {
    setActiveActivityBarItem((prev) => (prev === value ? '' : value));
  };

  return (
    <section className='flex-1 flex min-h-0'>
      <div className='h-full w-12'>
        <ScrollArea className='flex flex-col h-full min-h-0 w-full border-r-1 items-center'>
          <ActivityBarItem
            active={activeActivityBarItem}
            value='profile'
            label='Profile'
            onClick={handleClickActivityBarItem}
            contentSheet={<ProfileSidebar />}
          >
            <ProfileLineIcon className='size-6' />
          </ActivityBarItem>
        </ScrollArea>
      </div>
      <ResizablePanelGroup direction={isMd ? 'horizontal' : 'vertical'} className='w-full h-full'>
        {/* ExplorerSidebar */}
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
          {activeActivityBarItem === 'profile' && <ProfileSidebar />}
        </ResizablePanel>
        <ResizableHandle
          className={cn('bg-theme-stroke', activeActivityBarItem !== '' ? 'flex' : 'hidden')}
          withHandle
        />
        <ResizablePanel defaultSize={85} minSize={50} className='h-full'>
          {/* Panel bên phải để có thể hiển thị bật file hoặc bật file */}
          <ContactWorkspacePanel />
        </ResizablePanel>
      </ResizablePanelGroup>
    </section>
  );
};

export default ContactMePage;
