import {ScrollArea} from '@/components/ui/scroll-area';
import type {Project} from '@/utils/types';
import BulletItem from '../components/BulletItem';
import ProjectMedia from './ProjectMedia';
import useBreakpoint from '@/hooks/useBreakpoints';
import Heading from '../components/Heading';
import SectionWrapper from '../components/SectionWrapper';
import {ResizablePanel} from '@/components/ui/resizable';
import {useRef, useState} from 'react';
type ProjectMainContentProps = {
  project: Project;
};
const ProjectMainContent = ({project}: ProjectMainContentProps) => {
  const {isLg} = useBreakpoint();
  const [isPanelExpanded, setIsPanelExpanded] = useState(true);
  const prevIsAboveThresholdRef = useRef(true);
  //func
  const handlePanelResizeThreshold = (size: number) => {
    const isAboveThreshold = size > 70;
    if (isAboveThreshold !== prevIsAboveThresholdRef.current) {
      setIsPanelExpanded(isAboveThreshold);
      prevIsAboveThresholdRef.current = isAboveThreshold;
    }
  };
  return (
    <ResizablePanel defaultSize={85} minSize={50} onResize={handlePanelResizeThreshold}>
      <ScrollArea className='h-full'>
        <div className='flex p-4'>
          {isLg && isPanelExpanded && (
            <ProjectMedia project={project} isPanelExpanded={isPanelExpanded} className='pr-4' />
          )}

          <div className='flex-1'>
            <h1 className='text-primary-background text-3xl sm:text-4xl font-semibold'>{project.name}</h1>
            <p className='mt-1 sm:mt-2 text-heading-foreground'>{project.longDescription}</p>
            {(!isLg || !isPanelExpanded) && (
              <>
                <Heading>Media Gallery</Heading>
                <ProjectMedia project={project} isPanelExpanded={isPanelExpanded} />
              </>
            )}
            {/* Feauture */}
            <Heading>Features</Heading>
            <SectionWrapper>
              {project.features.map((feature) => (
                <BulletItem key={feature}>{feature}</BulletItem>
              ))}
            </SectionWrapper>
            {/* Achievements */}
            <Heading>Achievements</Heading>
            <SectionWrapper>
              {project.achievements.map((achievement) => (
                <BulletItem key={achievement}>{achievement}</BulletItem>
              ))}
            </SectionWrapper>
            {/* Lessons Learned */}
            <Heading>Lessons Learned</Heading>
            <SectionWrapper>
              {project.lessons.map((lesson) => (
                <BulletItem key={lesson}>{lesson}</BulletItem>
              ))}
            </SectionWrapper>
            {/* Related Project */}
            <Heading>Related Project</Heading>
            <SectionWrapper>
              <></>
            </SectionWrapper>
          </div>
        </div>
      </ScrollArea>
    </ResizablePanel>
  );
};

export default ProjectMainContent;
