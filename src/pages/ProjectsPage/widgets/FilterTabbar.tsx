import {ScrollArea, ScrollBar} from '@/components/ui/scroll-area';
import FilterOptionTab from '../components/FilterOptionTab';
import SearchLineIcon from '@/assets/icons/search-line.svg?react';
const FilterTabbar = () => {
  return (
    <ScrollArea className='w-full'>
      <div className='flex border-b-1 border-theme-stroke w-full rounded-none justify-start bg-transparent p-0 h-10 flex-none'>
        <FilterOptionTab pre={<SearchLineIcon className='size-4.5 mr-1.5' />} onCloseTab={() => {}}>
          <p>Name: </p>
        </FilterOptionTab>
      </div>
      <ScrollBar orientation='horizontal' className='h-2' />
    </ScrollArea>
  );
};

export default FilterTabbar;
