import React from 'react';
import SettingsIcon from '@/assets/icons/settings-fill.svg?react';
import {iconClassName} from '../className';
import VolumeUpIcon from '@/assets/icons/volume-up-fill.svg?react';
import VolumeMuteIcon from '@/assets/icons/volume-mute-fill.svg?react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import {Slider} from '@/components/ui/slider';
import {useTranslation} from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';
type SettingButtonProps = {
  isOpenDialog: boolean;
  onOpenDialog: React.Dispatch<React.SetStateAction<boolean>>;
};
const SettingButton = ({isOpenDialog, onOpenDialog}: SettingButtonProps) => {
  const {t} = useTranslation('setting-modal');
  return (
    <Dialog open={isOpenDialog} onOpenChange={onOpenDialog}>
      <DialogTrigger asChild>
        <button className='group h-full cursor-pointer px-4 border-l-2 border-theme-stroke'>
          <SettingsIcon className={`${iconClassName} group-hover:text-icon-setting-foreground`} />
        </button>
      </DialogTrigger>

      <DialogContent className='bg-theme-background'>
        <DialogHeader>
          <DialogTitle className='text-heading-foreground'>{t('settings')}</DialogTitle>
          <DialogDescription />
        </DialogHeader>
        {/* Music */}
        <div className='flex flex-col gap-2'>
          <p className='text-heading-foreground'>{t('music')}</p>
          <div className='flex items-center justify-between gap-2.5 '>
            <button className='cursor-pointer'>
              <VolumeMuteIcon className={iconClassName} />
            </button>
            <Slider defaultValue={[33]} max={100} step={1} />
            <button className='cursor-pointer'>
              <VolumeUpIcon className={iconClassName} />
            </button>
          </div>
        </div>
        {/* Themes */}
        <div className='flex flex-col gap-2'>
          <p className='text-heading-foreground'>{t('themes')}</p>
        </div>
        {/* Languages */}
        <LanguageSwitcher onOpenDialog={onOpenDialog} />
      </DialogContent>
    </Dialog>
  );
};

export default SettingButton;
