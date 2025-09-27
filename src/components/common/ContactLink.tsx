import {useAppDispatch} from '@/app/hooks';
import {closeSidebarSheet} from '@/features/components/sidebarSheetSlice';
import useBreakpoint from '@/hooks/useBreakpoints';
import type React from 'react';

type ContactLinkProps = {
  href: string;
  target?: '_blank' | '_parent' | '_self' | '_top';
  icon: React.ReactNode;
  content: string;
};
const ContactLink = ({href, target = '_blank', icon, content}: ContactLinkProps) => {
  const rel = target === '_blank' ? 'noopener noreferrer' : undefined;
  const dispatch = useAppDispatch();
  const {isMd} = useBreakpoint();
  const handleClick = () => {
    if (!isMd) dispatch(closeSidebarSheet());
  };
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className='flex items-center gap-2 hover:text-heading-foreground transition-all duration-300 ease-out pl-7 py-1'
      onClick={handleClick}
    >
      {icon}
      {content}
    </a>
  );
};

export default ContactLink;
