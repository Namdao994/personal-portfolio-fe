import notFoundImg from '@/assets/imgs/404.png';
import {PrismLight as SyntaxHighlighter} from 'react-syntax-highlighter';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';
import {notFoundCode, notFoundCodeMd, notFoundCodeXs} from './constants';
import useBreakpoint from '@/hooks/useBreakpoints';
SyntaxHighlighter.registerLanguage('tsx', tsx);
const customTheme = {
  keyword: {color: '#6361fb'},
  string: {color: '#00d5be'},
  function: {color: '#fb657f'},
  comment: {color: '#90a1b9'},
  'class-name': {color: '#f78c6c'},
  punctuation: {color: '#f4f6f8'},
};
const NotFoundPage = () => {
  const {isXs, isMd} = useBreakpoint();
  return (
    <section className='flex-1 flex justify-center items-start sm:items-center xl:items-start gap-10 md:gap-20 xl:gap-36.5 pt-0 xl:pt-49.5 flex-col xl:flex-row px-10'>
      <img src={notFoundImg} alt='404' className='w-70 md:w-78' />
      <SyntaxHighlighter
        language='tsx'
        showLineNumbers
        style={customTheme}
        customStyle={{
          fontSize: '1rem',
          lineHeight: '1.6',
          fontFamily: 'Fira Code, monospace',
          backgroundColor: 'transparent', // chỉnh màu nền
          color: '#f4f6f8',
        }}
        codeTagProps={{
          style: {
            whiteSpace: isMd ? '' : 'pre-wrap',
          },
        }}
      >
        {isMd ? notFoundCodeMd : isXs ? notFoundCodeXs : notFoundCode}
      </SyntaxHighlighter>
    </section>
  );
};

export default NotFoundPage;
