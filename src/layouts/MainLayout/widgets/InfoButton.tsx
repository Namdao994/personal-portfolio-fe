import InformationIcon from '@/assets/icons/information-fill.svg?react';
import {iconClassName} from '../className';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {githubLink} from '@/utils/constants';
import React from 'react';
import {Trans, useTranslation} from 'react-i18next';
type InfoButtonProps = {
  isOpenDialog: boolean;
  onOpenDialog: React.Dispatch<React.SetStateAction<boolean>>;
};
const InfoButton = ({isOpenDialog, onOpenDialog}: InfoButtonProps) => {
  const {t} = useTranslation('info-modal');
  return (
    <Dialog open={isOpenDialog} onOpenChange={onOpenDialog}>
      <DialogTrigger asChild>
        <button className='group h-full cursor-pointer px-4 border-l-2 border-theme-stroke'>
          <InformationIcon className={`${iconClassName} group-hover:text-icon-info-foreground`} />
        </button>
      </DialogTrigger>

      <DialogContent className='bg-theme-background' aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle className='text-heading-foreground'>{t('info')}</DialogTitle>
          <DialogDescription>
            <Trans
              i18nKey='projectInfo'
              ns='info-modal'
              values={{author: 'Nam Dao', designer: 'Yanka Darelova'}} // values để truyền biến
              components={{
                author: (
                  <a href={githubLink} target='_blank' className='text-primary-background underline' rel='noreferrer' />
                ),
                designer: (
                  <a
                    href='https://www.behance.net/darelova'
                    target='_blank'
                    className='text-primary-background underline'
                    rel='noreferrer'
                  />
                ),
              }}
            />
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default InfoButton;
