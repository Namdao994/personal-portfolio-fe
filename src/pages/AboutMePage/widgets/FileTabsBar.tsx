import {ScrollArea, ScrollBar} from '@/components/ui/scroll-area';
import ReactJSIcon from '@/assets/icons/react.svg?react';
import FileTab from '../components/FileTab';
import {useAppDispatch, useAppSelector} from '@/app/hooks';
import {addActiveFileToTab, removeActiveFileFromTab, setActiveFile} from '@/features/portfolioFileSlice';
import type {PortfolioFile} from '@/utils/types';

const FileTabsBar = () => {
  const dispatch = useAppDispatch();
  const activeFiles = useAppSelector((state) => state.portfolioFile.activeFiles) || [];
  const portfolioFile = useAppSelector((state) => state.portfolioFile.file);
  const handleCloseTab = (value: string) => {
    const fileTitle = value.concat('.tsx');
    dispatch(removeActiveFileFromTab(fileTitle));
  };
  const handleSelectFile = (file: PortfolioFile) => {
    if (portfolioFile?.title === file.title) return;
    dispatch(setActiveFile(file));
    //Nếu tìm thấy trong mảng thì return chứ không push thêm vào
    if (activeFiles.find((item) => item.title === file.title)) return;
    dispatch(addActiveFileToTab(file));
  };
  return (
    <ScrollArea className='w-full'>
      <div className='flex border-b-1 border-theme-stroke w-full rounded-none justify-start bg-transparent p-0 h-10 flex-none'>
        {activeFiles.map((item) => {
          const value = item.title.split('.')[0].toLowerCase();
          return (
            <FileTab
              key={value}
              value={value}
              pre={<ReactJSIcon className='text-icon-react-foreground mr-1.5 size-4.5' />}
              onClickTab={() => handleSelectFile(item)}
              onCloseTab={() => handleCloseTab(value)}
            >
              {item.title}
            </FileTab>
          );
        })}
      </div>
      <ScrollBar orientation='horizontal' className='h-2' />
    </ScrollArea>
  );
};

export default FileTabsBar;
