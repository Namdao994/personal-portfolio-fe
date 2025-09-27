import React from 'react';

type SectionWrapperType = {
  children: React.ReactNode;
};
const SectionWrapper = ({children}: SectionWrapperType) => {
  return <div className='pl-2 sm:pl-4 flex flex-col gap-1.5 sm:gap-2'>{children}</div>;
};

export default SectionWrapper;
