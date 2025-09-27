import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from '@/components/ui/resizable';
import CodeViewer from './CodeViewer';
import {ScrollArea} from '@/components/ui/scroll-area';
import CodePreview from './CodePreview';
import React from 'react';
import FileTabsBar from './FileTabsBar';
import {useAppSelector} from '@/app/hooks';
import EmptyWorkspace from './EmptyWorkspace';
const WorkspacePanel = React.memo(() => {
  const activeFile = useAppSelector((state) => state.portfolioFile.file);
  return (
    <>
      {activeFile ? (
        <>
          {/* Tabs */}
          <FileTabsBar />
          {/* Tabs Content */}
          <ResizablePanelGroup direction='horizontal' className='w-full h-full'>
            {/* CodeViewer */}
            <ResizablePanel defaultSize={50} minSize={40} className='h-full hidden xl:block'>
              <CodeViewer code={activeFile?.viewer || ''} />
            </ResizablePanel>
            <ResizableHandle className='bg-theme-stroke hidden xl:flex' withHandle />
            {/* CodePreview */}
            <ResizablePanel defaultSize={50} minSize={40} className=''>
              <ScrollArea className='h-full px-4'>
                <CodePreview jsxString={activeFile?.preview || ''} />
              </ScrollArea>
            </ResizablePanel>
          </ResizablePanelGroup>
        </>
      ) : (
        <EmptyWorkspace />
      )}
    </>
  );
});

export default WorkspacePanel;
