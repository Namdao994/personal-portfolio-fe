import {NavLink, useLocation, useNavigate} from 'react-router';
import {navLinkClassName} from '../className';
import MenuLineIcon from '@/assets/icons/menu-line.svg?react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {Fragment} from 'react/jsx-runtime';
import {screenList} from '../constants';
import InfoButton from './InfoButton';
import SettingButton from './SettingButton';
import MusicButton from '../components/MusicButton';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';
const NavigationBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {t} = useTranslation('main-layout');
  const [isSettingDialogOpen, setIsSettingDialogOpen] = useState(false);
  const [isInfoDialogOpen, setIsInfoDialogOpen] = useState(false);
  return (
    <>
      <nav className='lg:flex h-full hidden'>
        {screenList.map((screen) => {
          const isActive = screen.to === '/' ? location.pathname === '/' : location.pathname.startsWith(screen.to);
          return (
            <NavLink
              key={screen.label}
              to={screen.to}
              className={
                isActive
                  ? `${navLinkClassName} border-b-primary-background pb-0 border-b-2 text-heading-foreground`
                  : `${navLinkClassName} border-theme-stroke pb-[1px]`
              }
            >
              {t(screen.label)}
            </NavLink>
          );
        })}
      </nav>
      <div className='lg:flex hidden ml-auto text-foreground h-full items-center'>
        <MusicButton />
        <SettingButton isOpenDialog={isSettingDialogOpen} onOpenDialog={setIsSettingDialogOpen} />
        <InfoButton isOpenDialog={isInfoDialogOpen} onOpenDialog={setIsInfoDialogOpen} />
      </div>
      {/* Navigation for mobile */}
      <div className='flex-1 h-full flex items-center lg:hidden'>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <MenuLineIcon className='ml-auto h-8 aspect-square mr-3 sm:mr-4' />
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-[90vw] bg-theme-background' align='end'>
            <DropdownMenuLabel className='text-lg sm:text-xl text-foreground font-normal py-3 sm:py-4'>
              # {t('menu-navigate')}:
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {screenList.map((screen) => {
                const isActive =
                  screen.to === '/' ? location.pathname === '/' : location.pathname.startsWith(screen.to);
                return (
                  <Fragment key={screen.to}>
                    <DropdownMenuItem
                      className={`text-lg sm:text-xl font-normal py-3 sm:py-4 ${
                        isActive ? 'text-primary-background' : 'text-heading-foreground'
                      }`}
                      onSelect={() => navigate(screen.to)}
                    >
                      {t(screen.label)}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </Fragment>
                );
              })}
            </DropdownMenuGroup>
            <DropdownMenuLabel className='text-lg sm:text-xl text-foreground font-normal py-3 sm:py-4'>
              # {t('menu-more')}:
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className='text-lg sm:text-xl font-normal py-3 sm:py-4 text-heading-foreground'
              onSelect={() => setIsSettingDialogOpen(true)}
            >
              {t('settings')}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className='text-lg sm:text-xl font-normal py-3 sm:py-4 text-heading-foreground'
              onSelect={() => setIsInfoDialogOpen(true)}
            >
              {t('info')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
};

export default NavigationBar;
