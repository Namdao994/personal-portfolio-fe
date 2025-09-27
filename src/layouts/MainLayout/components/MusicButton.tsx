import VolumeUpIcon from '@/assets/icons/volume-up-fill.svg?react';
import VolumeMuteIcon from '@/assets/icons/volume-mute-fill.svg?react';

import {iconClassName} from '../className';
import {useState} from 'react';
import AppTooltip from '@/components/common/AppTooltip';

const MusicButton = () => {
  const [isMusicOn, setIsMusicOn] = useState(false);
  return (
    <AppTooltip side='bottom' content={<p>{isMusicOn ? 'Music On' : 'Music Off'}</p>}>
      <button
        className='group h-full cursor-pointer px-4 border-l-1 border-theme-stroke'
        onClick={() => setIsMusicOn(!isMusicOn)}
      >
        {isMusicOn ? (
          <VolumeUpIcon className={`${iconClassName} group-hover:text-icon-music-foreground`} />
        ) : (
          <VolumeMuteIcon className={`${iconClassName} group-hover:text-icon-music-foreground`} />
        )}
      </button>
    </AppTooltip>
  );
};

export default MusicButton;
