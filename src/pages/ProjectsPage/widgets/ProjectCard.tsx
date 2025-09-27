import InformationLineIcon from '@/assets/icons/information-line.svg?react';
import EarthLineIcon from '@/assets/icons/earth-line.svg?react';
import ButtonCard from '../components/ButtonCard';
import {useNavigate} from 'react-router';
import MediaPreview from '@/widgets/common/MediaPreview';
import type {Project} from '@/utils/types';
import {TECH_STACK_ICON_MAP} from '../constants';
import LivePreviewDropdown from '../components/LivePreviewDropdown';
type ProjectCardProps = {
  idx: number;
  project: Project;
};
const ProjectCard = ({idx, project}: ProjectCardProps) => {
  const navigate = useNavigate();
  return (
    <div className='w-70 sm:w-85 lg:w-95 xl:w-100'>
      <h3 className='text-project-name font-semibold'>
        Project {idx} <span className='text-foreground'>// {project.shortName}</span>
      </h3>
      <div className='w-full mt-4 bg-popover rounded-lg overflow-hidden border border-theme-stroke'>
        <MediaPreview
          content={<img src={project.imgs[0]} alt='preview' className='block w-full h-full object-contain' />}
        >
          <img src={project.imgs[0]} alt='thumbnail' className='block w-full h-40 sm:h-45 lg:h-50 object-cover' />
        </MediaPreview>
        <div className='p-4 lg:p-8 rounded-b-md'>
          <div className='flex items-center gap-2 pb-2 flex-wrap'>
            {project.techStack.map((tech) => {
              const Icon = TECH_STACK_ICON_MAP[tech];
              return <Icon key={tech} className='size-6' />;
            })}
          </div>
          <p className='text-sm sm:text-base'>{project.shortDescription}</p>
          <div className='pt-3 lg:pt-5 flex items-center gap-2 lg:gap-4'>
            <ButtonCard
              icon={<InformationLineIcon className='size-4 sm:size-5' />}
              onClick={() => navigate('/projects/fda')}
            >
              view-detail
            </ButtonCard>
            <LivePreviewDropdown
              projectLinkPreview={project.links.preview}
              icon={<EarthLineIcon className='size-4 sm:size-5' />}
              activeTriggerClassName='bg-primary-background text-theme-backdrop'
            >
              live-preview
            </LivePreviewDropdown>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
