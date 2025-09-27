import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {defaultLang, iconLanguages, languages} from '../constants';
import {Command, CommandGroup, CommandItem, CommandList} from '@/components/ui/command';
import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover';
import {Button} from '@/components/ui/button';
import {Check, ChevronsUpDown} from 'lucide-react';
import {cn} from '@/lib/utils';
import {useAppDispatch, useAppSelector} from '@/app/hooks';
import {setLanguage} from '@/features/languageSlice';
type LanguageSwitcherProps = {
  onOpenDialog: React.Dispatch<React.SetStateAction<boolean>>;
};
const LanguageSwitcher = ({onOpenDialog}: LanguageSwitcherProps) => {
  const [openLangBox, setOpenLangBox] = useState(false);
  const dispatch = useAppDispatch();
  const currentLang = useAppSelector((state) => state.language.lang);
  console.log('activeLang', currentLang);
  const currentLangItem = languages.find((item) => item.value === currentLang) ?? defaultLang;
  console.log('currentLangItem', currentLangItem);
  const {i18n} = useTranslation();
  const {t} = useTranslation('setting-modal');

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    dispatch(setLanguage(lng));
  };
  return (
    <div className='flex flex-col gap-2'>
      <p className='text-heading-foreground'>{t('languages')}</p>
      <Popover open={openLangBox} onOpenChange={setOpenLangBox}>
        <PopoverTrigger asChild>
          <Button
            variant='outline'
            role='combobox'
            aria-expanded={openLangBox}
            className='w-50 cursor-pointer justify-between '
          >
            <p className='flex items-center gap-2 opacity-80 hover:opacity-100'>
              {React.createElement(iconLanguages[currentLangItem.value], {className: 'w-4 h-4'})}
              {currentLangItem.label}
            </p>
            <ChevronsUpDown className='opacity-50' />
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-50 p-0'>
          <Command>
            <CommandList>
              <CommandGroup>
                {languages.map((lang) => (
                  <CommandItem
                    key={lang.value}
                    value={lang.value}
                    onSelect={(value) => {
                      if (value === i18n.resolvedLanguage) {
                        // tránh đổi lại cùng ngôn ngữ
                        setOpenLangBox(false);
                        onOpenDialog(false);
                        return;
                      }
                      changeLanguage(value);
                      setOpenLangBox(false);
                      onOpenDialog(false);
                    }}
                    className='cursor-pointer'
                  >
                    <p className='flex items-center gap-2 opacity-80 hover:opacity-100'>
                      {React.createElement(iconLanguages[lang.value])}
                      {lang.label}
                    </p>
                    <Check className={cn('ml-auto', currentLang === lang.value ? 'opacity-100' : 'opacity-0')} />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default LanguageSwitcher;
