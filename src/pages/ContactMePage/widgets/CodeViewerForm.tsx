import {ScrollArea, ScrollBar} from '@/components/ui/scroll-area';
import {Toggle} from '@/components/ui/toggle';
import {createElement, PrismLight as SyntaxHighlighter} from 'react-syntax-highlighter';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';
import ConnerDownLeftLine from '@/assets/icons/corner-down-left-line.svg?react';
import {useMemo, useState} from 'react';
import AppTooltip from '@/components/common/AppTooltip';
import {cn} from '@/lib/utils';
// Đăng ký ngôn ngữ (rất quan trọng nếu dùng PrismLight)
SyntaxHighlighter.registerLanguage('tsx', tsx);
type CodeViewerFormTypes = {
  code: string;
};
const customTheme = {
  keyword: {color: '#c792ea'},
  string: {color: '#ecc48d'},
  number: {color: '#f78c6c'},
  function: {color: '#82aaff'},
  operator: {color: '#89ddff'},
  comment: {color: '#5c6773'},
  constant: {color: '#ffcb6b'},
  variable: {color: '#82aaff'},
  property: {color: '#80cbc4'},
  tag: {color: '#ff5370'},
  'class-name': {color: '#f78c6c'},
  'attr-name': {color: '#c3e88d'},
  'attr-value': {color: '#f07178'},
  punctuation: {color: '#89ddff'},
  boolean: {color: '#ff5370'},
  regex: {color: '#f78c6c'},
  builtin: {color: '#82aaff'},
};
const CodeViewerForm = ({code = ''}: CodeViewerFormTypes) => {
  const [isWrapLines, setIsWrapLines] = useState(true);
  const tooltipContent = useMemo(() => <p>Wrap Lines</p>, []);

  return (
    <ScrollArea className='h-full py-3 px-10 relative'>
      <AppTooltip content={tooltipContent} side='bottom'>
        <Toggle
          variant='outline'
          aria-label='Toggle italic'
          className={cn(
            "absolute top-5 right-5 border-theme-stroke cursor-pointer hover:bg-theme-backdrop [&_svg:not([class*='size-'])]:size-4.5",
            isWrapLines ? 'bg-theme-backdrop' : ''
          )}
          pressed={isWrapLines}
          onPressedChange={setIsWrapLines}
        >
          <ConnerDownLeftLine />
        </Toggle>
      </AppTooltip>

      <SyntaxHighlighter
        lineProps={{style: {display: 'flex'}}}
        language='tsx'
        style={customTheme}
        showLineNumbers
        customStyle={{
          fontSize: '1rem',
          lineHeight: '1.6',
          backgroundColor: 'transparent', // chỉnh màu nền
          paddingBottom: '0.75rem',
          color: '#fff',
        }}
        codeTagProps={{
          style: {
            whiteSpace: isWrapLines ? 'pre-wrap' : '',
          },
          className: 'font-display',
        }}
        renderer={({rows, stylesheet, useInlineStyles}) => {
          return rows.map((row, index) => {
            const children = row.children;
            const lineNumberElement = children?.shift();
            if (lineNumberElement) {
              row.children = [
                lineNumberElement,
                {
                  children,
                  properties: {className: ['syntax-highlighter-line-content']},
                  tagName: 'span',
                  type: 'element',
                },
              ];
            }

            return createElement({
              node: row,
              stylesheet,
              useInlineStyles,
              key: index,
            });
          });
        }}
      >
        {code}
      </SyntaxHighlighter>
      <ScrollBar orientation='vertical' />
      <ScrollBar orientation='horizontal' />
    </ScrollArea>
  );
};

export default CodeViewerForm;
