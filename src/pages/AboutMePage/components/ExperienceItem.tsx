import type {ReactNode} from 'react';
import InfoItem from './InfoItem';
import {v4 as uuidv4} from 'uuid';
type Task = {
  text: string;
};

type ExperienceItemTypes = {
  role?: string;
  company?: {
    icon?: ReactNode;
    text: string;
  };
  time?: {
    icon?: ReactNode;
    text: string;
  };
  tasks?: Task[];
};

const ExperienceItem = ({
  role = 'role here',
  company = {icon: undefined, text: 'company here'},
  time = {icon: undefined, text: 'time here'},
  tasks = [],
}: ExperienceItemTypes) => {
  //Make each task has difference id
  const modifiedTask = tasks.map((task) => ({...task, id: uuidv4()}));
  return (
    <div className='flex flex-col gap-2'>
      <div className='flex items-center justify-between flex-wrap gap-2'>
        <h3 className='text-xl text-heading-secondary-foreground font-semibold'>{role}</h3>
        <InfoItem text={time.text} showDot={false} icon={time.icon} />
      </div>
      <InfoItem text={company.text} showDot={false} icon={company.icon} />
      <div className='pl-4 flex flex-col gap-2'>
        {modifiedTask.map((task) => (
          <InfoItem key={task.id} text={task.text} />
        ))}
      </div>
    </div>
  );
};

export default ExperienceItem;
