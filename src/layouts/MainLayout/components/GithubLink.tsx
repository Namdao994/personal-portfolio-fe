import GradientText from '@/components/animations/GradientText';
import GithubIcon from '@/assets/icons/github-fill.svg?react';
import {iconClassName} from '../className';
import {githubLink} from '@/utils/constants';
import AppTooltip from '@/components/common/AppTooltip';

const GithubLink = () => {
  return (
    <AppTooltip content={<p>Github</p>}>
      <a
        href={githubLink}
        target='_blank'
        className='h-full flex items-center gap-2 px-4 lg:px-6 ml-auto xs:border-l-1 hover:border-l-1 border-theme-stroke hover:border-primary-background transition-all duration-300'
      >
        <GradientText className='hidden xs:block'>@namdao994</GradientText>
        <GithubIcon className={iconClassName} />
      </a>
    </AppTooltip>
  );
};

export default GithubLink;
