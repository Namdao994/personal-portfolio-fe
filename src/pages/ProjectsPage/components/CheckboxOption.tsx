import {Checkbox} from '@/components/ui/checkbox';
import {Label} from '@/components/ui/label';
import type React from 'react';
type CheckboxOptionType = {
  id: string;
  label: string;
  icon: React.ReactNode;
};
const CheckboxOption = ({id, label, icon}: CheckboxOptionType) => {
  return (
    <li className='flex items-center my-2 first:mt-0 last:mb-0'>
      <Checkbox
        id={id}
        className='cursor-pointer size-5 rounded-xs border-background-button dark:data-[state=checked]:bg-background-button data-[state=checked]:border-theme-stroke dark:bg-transparent data-[state=checked]:text-heading-foreground hover:ring-2'
      />
      <Label htmlFor={id} className='text-base cursor-pointer pl-6 text-heading-foreground font-normal'>
        {icon}
        {label}
      </Label>
    </li>
  );
};

export default CheckboxOption;
