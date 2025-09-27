import GradientText from '@/components/animations/GradientText';
import vietnamFlag from '@/assets/imgs/vietnam-flag.png';
import {githubLink} from '@/utils/constants';
import {useTranslation} from 'react-i18next';
const HomePage = () => {
  const {t} = useTranslation('home');
  return (
    <section className='flex-1 overflow-auto flex items-center justify-center lg:gap-10 xl:gap-30 px-4 sm:px-10'>
      <div className='flex flex-col'>
        <p className='text-lg ml-1'>{t('sub-heading')}</p>
        <h1 className='text-5xl sm:text-6xl text-heading-foreground mt-1'>{t('name-heading')}</h1>
        <GradientText className=' text-xl xs:text-2xl sm:text-3xl mt-2'>&gt; {t('role')}</GradientText>
        <div className='mt-12 xs:mt-18.75 ml-1 flex items-center gap-4'>
          <p className='text-sm xs:text-lg text-theme-foreground'>{t('first-comment')}</p>
          <img src={vietnamFlag} alt='vietnam-flag' className='w-5 sm:w-7' />
        </div>
        <p className='text-sm xs:text-lg ml-1 mt-2'>{t('second-comment')}</p>
        <p className='text-sm xs:text-lg ml-1 mt-2'>
          <span className='text-code-keyword'>const</span> <span className='text-code-variable'>githubLink</span>{' '}
          <span className='text-code-operator'>=</span>{' '}
          <a href={githubLink} target='_blank' className='ml-6 sm:ml-0 text-code-string hover:underline'>
            &quot;{githubLink}&quot;
          </a>
          <span className='text-code-operator'>;</span>
        </p>
      </div>
      <div className='flex-1 max-w-124.5 aspect-square bg-amber-300 hidden lg:block'></div>
    </section>
  );
};

export default HomePage;
