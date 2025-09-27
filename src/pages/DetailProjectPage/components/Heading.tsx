import type React from 'react';

type HeadingProps = {
  children: React.ReactNode;
};
const Heading = ({children}: HeadingProps) => {
  return <h3 className='text-primary-background text-xl sm:text-2xl font-semibold my-1 sm:my-2'>{children}</h3>;
};

export default Heading;
