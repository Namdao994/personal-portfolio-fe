import {Accordion} from '@/components/ui/accordion';
import SectionAccordionItem from '../../../components/common/SectionAccordionItem';
import {ScrollArea} from '@/components/ui/scroll-area';
import ProjectMetaInfo from '../components/ProjectMetaInfo';
import {META_DATA_ICON_MAP, TECH_STACK_ICON_MAP} from '../constants';
import type {Project} from '@/utils/types';
import {calculateDuration} from '@/utils/date';
import {capitalizeFirstLetter} from '@/utils/text';
import TechBadge from '../components/TechBadge';
import BulletItem from '../components/BulletItem';
import GithubIcon from '@/assets/icons/github.svg?react';
import FigmaIcon from '@/assets/icons/figma.svg?react';
import LinkButton from '../components/LinkButton';
type MoreInfoSidebarProps = {
  project: Project;
};
const MoreInfoSidebar = ({project}: MoreInfoSidebarProps) => {
  const meta = {
    status: `${capitalizeFirstLetter(project.status)}`,
    duration: `${calculateDuration(project.startDate, project.endDate)}`,
    contributors: project.contributors,
    domain: project.domain,
    category: project.category,
  };
  return (
    <ScrollArea className='h-full'>
      <Accordion
        type='multiple'
        defaultValue={['project-info', 'tech-stacks', 'key-responsibilities', 'project-links']}
      >
        {/* project-info */}
        <SectionAccordionItem
          value='project-info'
          label='project-info'
          contentClassName='px-4 py-2 flex flex-col gap-1'
        >
          {(Object.entries(meta) as [keyof typeof META_DATA_ICON_MAP, string][]).map(([key, value]) => {
            const Icon = META_DATA_ICON_MAP[key].icon;
            return (
              <ProjectMetaInfo
                key={value}
                icon={<Icon className='size-4' />}
                label={META_DATA_ICON_MAP[key].label}
                value={value}
              />
            );
          })}
        </SectionAccordionItem>
        {/* tech-stacks */}
        <SectionAccordionItem
          value='tech-stacks'
          label='tech-stacks'
          contentClassName='flex items-center gap-2 px-4 py-2 flex-wrap'
        >
          {project.techStack.map((tech) => {
            const key = tech.toLowerCase().replace('.', '') as keyof typeof TECH_STACK_ICON_MAP;
            const Icon = TECH_STACK_ICON_MAP[key].icon;
            const label = TECH_STACK_ICON_MAP[key].label;
            return <TechBadge key={tech} icon={<Icon className='size-4' />} label={label} />;
          })}
        </SectionAccordionItem>
        {/* key-responsibilities */}
        <SectionAccordionItem
          value='key-responsibilities'
          label='key-responsibilities'
          contentClassName='px-4 py-2 flex flex-col gap-2'
        >
          {project.keyResponsibilities.map((item) => (
            <BulletItem key={item}>{item}</BulletItem>
          ))}
        </SectionAccordionItem>
        {/* project-links */}
        <SectionAccordionItem
          value='project-links'
          label='project-links'
          contentClassName='px-4 py-2 flex flex-col gap-2'
        >
          <LinkButton
            href={project.links.figma}
            icon={<FigmaIcon className='size-4' />}
            label='Figma'
            hoverClass='hover:bg-hover-background-figma'
          />

          <LinkButton
            href={project.links.github}
            icon={<GithubIcon className='size-4' />}
            label='GitHub'
            hoverClass='hover:bg-hover-background-github'
          />
        </SectionAccordionItem>
      </Accordion>
    </ScrollArea>
  );
};

export default MoreInfoSidebar;
