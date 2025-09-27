import {Accordion} from '@/components/ui/accordion';
import {ScrollArea} from '@/components/ui/scroll-area';
import SectionAccordionItem from '@/components/common/SectionAccordionItem';
import CheckboxOption from '../components/CheckboxOption';
import SearchLineIcon from '@/assets/icons/search-line.svg?react';
import {Input} from '@/components/ui/input';
import {TECH_STACK_GROUPS, TECH_STACK_ICON_MAP} from '../constants';
import FilterSectionHeading from '../components/FilterSectionHeading';
import {Separator} from '@/components/ui/separator';
import {Fragment} from 'react/jsx-runtime';

const ProjectFilter = () => {
  return (
    <ScrollArea className='h-full'>
      <Accordion type='multiple' defaultValue={['filter', 'search']}>
        <SectionAccordionItem value='search' label='name' contentClassName='px-3 pt-3'>
          <div className='relative'>
            <Input
              name='search'
              type='text'
              autoComplete='off'
              placeholder='Name'
              className='peer border-theme-stroke rounded-lg border-2 ring-0 focus-visible:ring-0 text-heading-foreground pl-8'
            />
            <SearchLineIcon className='size-5 absolute top-1/2 -translate-y-1/2 left-2 pointer-events-none peer-focus:text-heading-foreground' />
          </div>
        </SectionAccordionItem>
        <SectionAccordionItem value='filter' label='tech-stack' contentClassName='px-7 mb-10'>
          {TECH_STACK_GROUPS.map((group, idx) => (
            <Fragment key={group.id}>
              <FilterSectionHeading>{group.label}</FilterSectionHeading>
              <ul>
                {group.options.map((option) => {
                  const Icon = TECH_STACK_ICON_MAP[option.id];
                  return (
                    <CheckboxOption
                      key={option.id}
                      icon={<Icon className='size-5.5' />}
                      id={option.id}
                      label={option.label}
                    />
                  );
                })}
              </ul>
              {idx < TECH_STACK_GROUPS.length - 1 && <Separator className='my-4' />}
            </Fragment>
          ))}
        </SectionAccordionItem>
      </Accordion>
    </ScrollArea>
  );
};

export default ProjectFilter;
