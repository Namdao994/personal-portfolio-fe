import type React from 'react';

type FilterSectionHeadingProps = {
  children: React.ReactNode;
};
const FilterSectionHeading = ({children}: FilterSectionHeadingProps) => {
  return <h4 className='font-medium text-heading-foreground my-4'>{children}</h4>;
};

export default FilterSectionHeading;
