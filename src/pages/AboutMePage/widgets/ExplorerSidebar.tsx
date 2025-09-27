import {Accordion} from '@/components/ui/accordion';
import {useState} from 'react';
import SectionAccordionItem from '../../../components/common/SectionAccordionItem';
import FolderAccordionItem from '../components/FolderAccordionItem';
import ReactIcon from '@/assets/icons/react.svg?react';
import ButtonTriggerFile from '../components/ButtonTriggerFile';
import {useAppDispatch, useAppSelector} from '@/app/hooks';
import {addActiveFileToTab, setActiveFile} from '@/features/portfolioFileSlice';
import type {PortfolioFile} from '@/utils/types';
import {personalInfoFiles} from '@/utils/portfolioFiles';
import ContactAccordion from '@/components/common/ContactAccordion';
import FindMeAccordion from '@/components/common/FindMeAccordion';
const ExplorerSidebar = () => {
  const dispatch = useAppDispatch();
  const portfolioFile = useAppSelector((state) => state.portfolioFile.file);
  const activePortfolioFiles = useAppSelector((state) => state.portfolioFile.activeFiles);
  const [openItems, setOpenItems] = useState<string[]>(['education', 'interests', 'bio']);
  const handleSelectFile = (file: PortfolioFile) => {
    if (portfolioFile?.title === file.title) return;
    dispatch(setActiveFile(file));
    //Nếu tìm thấy trong mảng thì return chứ không push thêm vào
    if (activePortfolioFiles.find((item) => item.title === file.title)) return;
    dispatch(addActiveFileToTab(file));
  };

  return (
    <Accordion type='multiple' defaultValue={['personal-info', 'contacts']}>
      <SectionAccordionItem value='personal-info' label='personal-info'>
        <Accordion type='multiple' value={openItems} onValueChange={setOpenItems} defaultValue={openItems}>
          <FolderAccordionItem openItems={openItems} value='bio' color='text-code-string' label='bio'>
            <ButtonTriggerFile
              icon={<ReactIcon className='h-4 text-icon-react-foreground' />}
              value={portfolioFile?.title ?? 'Untitled'}
              label='Bio.tsx'
              onClick={() => handleSelectFile(personalInfoFiles.bio)}
            />
          </FolderAccordionItem>
          <FolderAccordionItem openItems={openItems} value='education' color='text-code-keyword' label='education'>
            <ButtonTriggerFile
              icon={<ReactIcon className='h-4 text-icon-react-foreground' />}
              value={portfolioFile?.title ?? 'Untitled'}
              label='Education.tsx'
              onClick={() => handleSelectFile(personalInfoFiles.education)}
            />
          </FolderAccordionItem>
          <FolderAccordionItem openItems={openItems} value='interests' color='text-code-variable' label='interests'>
            <ButtonTriggerFile
              icon={<ReactIcon className='h-4 text-icon-react-foreground' />}
              value={portfolioFile?.title ?? 'Untitled'}
              label='Music.tsx'
              onClick={() => handleSelectFile(personalInfoFiles.music)}
            />
          </FolderAccordionItem>
        </Accordion>
      </SectionAccordionItem>
      <ContactAccordion />
      <FindMeAccordion />
    </Accordion>
  );
};

export default ExplorerSidebar;
