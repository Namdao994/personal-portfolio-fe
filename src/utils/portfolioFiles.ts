export const code = `// Test theme colors
import React, { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0); // state variable

  function handleClick() {
    const message = "Hello World"; // string
    let value = count + 1;         // operator
    console.log(message, value);   // property, variable
    return <Button onClick={() => setCount(value)}>Click Me</Button>; // tag, attr-name, attr-value
  }

  return (
    <div className="app-container">
      <h1>Counter: {count}</h1>
      {handleClick()}
    </div>
  );
};

export default App;
`;

export const personalInfoFiles = {
  bio: {
    title: 'Bio.tsx',
    viewer: `import InfoItem from './components/InfoItem';
import ExperienceItem from './components/ExperienceItem';
import {useTranslation} from 'react-i18next';

const Bio = () => {
  const {t} = useTranslation('about-me');
  return (
    <div className='mt-4 mb-16 flex flex-col gap-4'>
      {/* About me */}
      <div className="after:content-[''] after:block after:clear-both ">
        <img
          src='https://placehold.co/400x400'
          className='rounded-2xl h-60 aspect-square inline-block float-left mr-4'
        />
        <h3 className='text-primary-background text-2xl font-semibold'>
          {t('bio.content.about_me.title')}
        </h3>
        <p className='text-heading-foreground'>
          {t('bio.content.about_me.description')}
        </p>
      </div>
      {/* Education */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>
          {t('bio.content.education.title')}
        </h3>
        <div className='relative pl-4 flex flex-col gap-3'>
          {educationList.map((item) => (
            <InfoItem icon={<item.Icon />} text={t(item.text)} />
          ))}
        </div>
      </div>
      {/* Technical Skills */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>
          {t('bio.content.technical_skills.title')}
        </h3>
        <div className='flex items-center gap-3 flex-wrap justify-center px-5'>
          {technicalSkillsList.map(({content, bgBlurColor, href, Icon}) => (
            <TechTooltip key={content} content={<p>{content}</p>} bgBlurColor={bgBlurColor}>
              <a href={href} target='_blank' rel='noreferrer'>
                <Icon />
              </a>
            </TechTooltip>
          ))}
        </div>
      </div>
      {/* Certificates */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>
          {t('bio.content.certificates.title')}
        </h3>
        <div className='pl-4 flex flex-col gap-3'>
          {educationList.map((edu) => (
            <InfoItem key={edu.id} icon={edu.icon} text={t("edu.text")} />
          ))}
        </div>
      </div>
      {/* Experiences */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>Experiences</h3>
        <div className='pl-4 flex flex-col gap-3 text-heading-foreground border-left-bg-primary'>
          {experiencesList.map((exp) => (
            <ExperienceItem key={exp.id} role={exp.role} time={exp.time} company={exp.company} tasks={exp.tasks} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bio;
    `,
    preview: `
    <div className='mt-4 mb-16 flex flex-col gap-4'>
      {/* About me */}
      <div className="after:content-[''] after:block after:clear-both ">
        <img
          src='https://placehold.co/200x200'
          className='rounded-2xl h-60 aspect-square float-left inline-block mr-4'
        />
        <h3 className='text-primary-background text-2xl font-semibold'>{t("bio.content.about_me.title")}</h3>
        <p className='text-heading-foreground'>
          {t('bio.content.about_me.description')}
        </p>
      </div>
      {/* Education */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>{t('bio.content.education.title')}</h3>
        <div className='relative pl-4 flex flex-col gap-3'>
          <InfoItem icon={<AppWindowBookmarkIcon />} text={t('bio.content.education.degree')} />
          <InfoItem
            icon={<BookmarkDocumentIcon />}
            text={t('bio.content.education.university')}
          />
          <InfoItem icon={<CalendarDateIcon />} text={t('bio.content.education.time')} />
          <InfoItem icon={<RatingStarIcon />} text={t('bio.content.education.GPA')} />
        </div>
      </div>
      {/* Technical Skills */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>{t('bio.content.technical_skills.title')}</h3>
        <div className='flex items-center gap-3 flex-wrap justify-center px-5'>
          <TechTooltip content={<p>JavaScript</p>} bgBlurColor='bg-logo-javascript'>
            <a href='#!' target='_blank'>
              <JavaScriptIcon />
            </a>
          </TechTooltip>
          <TechTooltip content={<p>TypeScript</p>} bgBlurColor='bg-logo-typescript'>
            <a href='#!' target='_blank'>
              <TypeScriptIcon />
            </a>
          </TechTooltip>
          <TechTooltip content={<p>ReactJS</p>} bgBlurColor='bg-logo-react'>
            <a href='#!' target='_blank'>
              <ReactjsIcon />
            </a>
          </TechTooltip>
          <TechTooltip content={<p>Tailwind CSS</p>} bgBlurColor='bg-logo-tailwind'>
            <a href='#!' target='_blank'>
              <TailwindCSSIcon />
            </a>
          </TechTooltip>
          <TechTooltip content={<p>NodeJS</p>} bgBlurColor='bg-logo-nodejs'>
            <a href='#!' target='_blank'>
              <NodeJSIcon />
            </a>
          </TechTooltip>
          <TechTooltip content={<p>ExpressJS</p>} bgBlurColor='bg-logo-express'>
            <a href='#!' target='_blank'>
              <ExpressJSIcon />
            </a>
          </TechTooltip>
          <TechTooltip content={<p>MySQL</p>} bgBlurColor='bg-logo-mysql'>
            <a href='#!' target='_blank'>
              <MySqlIcon />
            </a>
          </TechTooltip>
          <TechTooltip content={<p>MongoDB</p>} bgBlurColor='bg-logo-mongodb'>
            <a href='#!' target='_blank'>
              <MongoDBIcon />
            </a>
          </TechTooltip>
        </div>
      </div>
      {/* Certificates */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>{t('bio.content.certificates.title')}</h3>
        <div className='pl-4 flex flex-col gap-3'>
          <InfoItem icon={<BookmarkDocumentIcon />} text={certificates[0]} />
        </div>
      </div>
      {/* Experiences */}
      <div>
        <h3 className='text-primary-background text-2xl font-semibold mb-2'>{t('bio.content.experiences.title')}</h3>
        <div className='pl-4 flex flex-col gap-3 text-heading-foreground border-left-bg-primary'>
          <ExperienceItem
            role={experiences[0].position}
            time={{icon: <CalendarDateIcon />, text: experiences[0].time}}
            company={{icon: <HouseChimneyIcon />, text: experiences[0].company}}
            tasks={[
              {
                text: experiences[0].descriptions[0],
              },
              {
                text: experiences[0].descriptions[1],
              },
              {
                text: experiences[0].descriptions[2],
              },
            ]}
          />
        </div>
      </div>
    </div>
    `,
  },
  music: {
    title: 'Music.tsx',
    viewer: `import InfoItem from './components/InfoItem';
import ExperienceItem from './components/ExperienceItem';
import {useTranslation} from 'react-i18next';

const Music = () => {
  const {t} = useTranslation('about-me');
  return (
    <div className='mt-4 mb-16 flex flex-col gap-4'>
      
    </div>
  );
};

export default Music;
    `,
    preview: `
    <div className='mt-4 mb-16 flex flex-col gap-4'>
      {/* About me */}
      <div className="after:content-[''] after:block after:clear-both ">
        <img
          src='https://placehold.co/400x400'
          className='rounded-2xl h-60 aspect-square float-left inline-block mr-4'
        />
        <h3 className='text-primary-background text-2xl font-semibold'>{t("bio.content.about_me.title")}</h3>
        <p className='text-heading-foreground'>
          {t('bio.content.about_me.description')}
        </p>
      </div>
    </div>
    `,
  },
  education: {
    title: 'Education.tsx',
    viewer: `import InfoItem from './components/InfoItem';
import ExperienceItem from './components/ExperienceItem';
import {useTranslation} from 'react-i18next';

const Education = () => {
  const {t} = useTranslation('about-me');
  return (
    <div className='mt-4 mb-16 flex flex-col gap-4'>
      
    </div>
  );
};

export default Education;
    `,
    preview: `
    <div className='mt-4 mb-16 flex flex-col gap-4'>
      {/* About me */}
      <div className="after:content-[''] after:block after:clear-both ">
        <img
          src='https://placehold.co/400x400'
          className='rounded-2xl h-60 aspect-square float-left inline-block mr-4'
        />
        <h3 className='text-primary-background text-2xl font-semibold'>Education</h3>
        <p className='text-heading-foreground'>
          {t('bio.content.about_me.description')}
        </p>
      </div>
    </div>
    `,
  },
};
