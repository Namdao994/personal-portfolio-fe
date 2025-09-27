import SectionAccordionItem from './SectionAccordionItem';
import ContactLink from './ContactLink';
import useBreakpoint from '@/hooks/useBreakpoints';
import MailSendLineIcon from '@/assets/icons/mail-send-line.svg?react';
import PhoneLineIcon from '@/assets/icons/phone-line.svg?react';
const ContactAccordion = () => {
  const {isLg} = useBreakpoint();
  return (
    <SectionAccordionItem value='contacts' label='contacts' contentClassName='flex flex-col mt-2'>
      <ContactLink
        href={isLg ? 'https://mail.google.com/mail/?view=cm&fs=1&to=Namdao994@gmail.com' : 'mailto:Namdao994@gmail.com'}
        target={isLg ? '_blank' : '_self'}
        icon={<MailSendLineIcon className='size-4' />}
        content='Namdao994@gmail.com'
      />
      <ContactLink href='tel:+84339942035' icon={<PhoneLineIcon className='size-4' />} content='+84339942035' />
    </SectionAccordionItem>
  );
};

export default ContactAccordion;
