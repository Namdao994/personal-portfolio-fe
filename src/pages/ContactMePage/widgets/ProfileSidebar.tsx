import ContactSection from '@/components/common/ContactAccordion';
import FindMeAccordion from '@/components/common/FindMeAccordion';
import {Accordion} from '@/components/ui/accordion';
import {ScrollArea} from '@/components/ui/scroll-area';

const ProfileSidebar = () => {
  return (
    <ScrollArea className='h-full'>
      <Accordion type='multiple' defaultValue={['contacts', 'find-me-also-in']}>
        {/* contacts */}
        <ContactSection />
        {/* find-me-also-in */}
        <FindMeAccordion />
      </Accordion>
    </ScrollArea>
  );
};

export default ProfileSidebar;
