import React from 'react';

interface BulletItemProps {
  children: React.ReactNode;
}

const BulletItem = ({children}: BulletItemProps) => {
  return (
    <p className='flex items-start gap-2 text-heading-foreground'>
      <span className='w-1.5 h-1.5 bg-white rounded-full inline-block mt-2.5 flex-shrink-0'></span>
      {children}
    </p>
  );
};

export default BulletItem;
