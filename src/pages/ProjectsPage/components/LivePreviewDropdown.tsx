import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {ICON_ROLE_MAP} from '../constants';
import {capitalizeFirstLetter} from '@/utils/text';
import type React from 'react';
import {useState} from 'react';
import ButtonCard from './ButtonCard';
import type {ProjectLinkPreview} from '@/utils/types';
import useBreakpoint from '@/hooks/useBreakpoints';

type LivePreviewDropdownProps = {
  children: React.ReactNode;
  projectLinkPreview: ProjectLinkPreview;
  icon: React.ReactNode;
  activeTriggerClassName?: string;
};
const LivePreviewDropdown = ({
  children,
  icon,
  projectLinkPreview,
  activeTriggerClassName,
}: LivePreviewDropdownProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const {isSm} = useBreakpoint();
  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger asChild>
        <ButtonCard icon={icon} isActive={isDropdownOpen} activeClassName={activeTriggerClassName}>
          {children}
        </ButtonCard>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-56' align={isSm ? 'start' : 'end'}>
        <DropdownMenuGroup>
          {projectLinkPreview.accounts.map((acc) => {
            const Icon = ICON_ROLE_MAP[acc.role as keyof typeof ICON_ROLE_MAP];
            return (
              <DropdownMenuItem asChild key={acc.email}>
                <a
                  href={`${projectLinkPreview.baseUrl}?email=${acc.email}&password=${acc.password}`}
                  target='_blank'
                  className='cursor-pointer flex items-center gap-1'
                >
                  {Icon && <Icon className='size-5' />}
                  {capitalizeFirstLetter(acc.role)} Account
                </a>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LivePreviewDropdown;
