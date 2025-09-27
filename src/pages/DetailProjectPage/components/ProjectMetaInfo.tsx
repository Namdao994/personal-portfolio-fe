import type React from 'react';

type ProjectMetaInfoProps = {
  label: string;
  value: string;
  icon: React.ReactNode;
};
const ProjectMetaInfo = ({label, value, icon}: ProjectMetaInfoProps) => {
  return (
    <div className='flex items-center justify-between gap-2'>
      <p className='flex items-center gap-1 text-heading-foreground'>
        {icon}
        {label}:
      </p>
      <p className='whitespace-nowrap'>{value}</p>
    </div>
  );
};

export default ProjectMetaInfo;
