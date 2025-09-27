import {useMediaQuery} from 'usehooks-ts';
import {BREAKPOINTS} from '@/utils/constants';

const useBreakpoint = () => {
  const isXs = useMediaQuery(BREAKPOINTS.xs);
  const isSm = useMediaQuery(BREAKPOINTS.sm);
  const isMd = useMediaQuery(BREAKPOINTS.md);
  const isLg = useMediaQuery(BREAKPOINTS.lg);
  const isXl = useMediaQuery(BREAKPOINTS.xl);
  const is2xl = useMediaQuery(BREAKPOINTS['2xl']);

  return {isXs, isSm, isMd, isLg, isXl, is2xl};
};

export default useBreakpoint;
