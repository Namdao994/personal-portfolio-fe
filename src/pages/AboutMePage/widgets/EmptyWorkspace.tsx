import CodeSSlashFillIcon from '@/assets/icons/code-s-slash-fill.svg?react';
import {PrismLight as SyntaxHighlighter} from 'react-syntax-highlighter';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';
import {emptyWorkspaceCodeDemo, emptyWorkspaceCodeDemoXS, emptyWorkspaceCodeDemoXL} from '../constants';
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

const EmptyWorkspace = () => {
  const {isMd, isXs} = useBreakpoint();
  return (
    <div className='h-full w-full flex items-center justify-center gap-5 lg:gap-10 xl:gap-20 flex-col lg:flex-row p-4'>
      <CodeSSlashFillIcon className='size-50 min-w-50 min-h-50 lg:size-70 lg:min-w-70 text-theme-stroke' />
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
        {isMd ? emptyWorkspaceCodeDemoXL : isXs ? emptyWorkspaceCodeDemoXS : emptyWorkspaceCodeDemo}
      </SyntaxHighlighter>
    </div>
  );
};

export default EmptyWorkspace;
