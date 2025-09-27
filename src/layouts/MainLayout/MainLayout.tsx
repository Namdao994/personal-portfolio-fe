import Aurora from '@/components/animations/Aurora';
import {Outlet} from 'react-router';
import SocialLink from './components/SocialLink';
import GradientText from '@/components/animations/GradientText';
import GithubLink from './components/GithubLink';
import NavigationBar from './widgets/NavigationBar';
import {socialMediaList} from './constants';
import {useTranslation} from 'react-i18next';

const MainLayout = () => {
  const {t} = useTranslation('main-layout');
  return (
    <div className='p-1 xs:p-4 lg:p-8 bg-theme-backdrop h-screen w-screen'>
      {/* <Aurora colorStops={['#1E2A78', '#6B5DE7', '#A7ECA2']} blend={0.5} amplitude={1.0} speed={0.5} /> */}
      <div className='h-full w-full bg-theme-background-soft rounded-lg border border-theme-stroke z-1 relative flex flex-col'>
        <header className='h-14 w-full items-center flex border-b-1'>
          <div className='w-58 xl:w-78 h-full flex items-center pl-6 md:border-r-1 border-theme-stroke '>
            <h2 className='text-foreground'>Nam Dao</h2>
          </div>
          <NavigationBar />
        </header>
        {/* Main Layout */}
        <Outlet />
        {/* Footer */}
        <footer className='h-14 w-full flex items-center border-t-1 border-theme-stroke'>
          <GradientText className='h-full text-sm xs:text-base px-2 xs:px-6 border-r-1 border-theme-stroke'>
            {t('find-me-in')}
          </GradientText>
          {socialMediaList.map((social) => (
            <SocialLink key={social.to} social={social} />
          ))}
          <GithubLink />
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
