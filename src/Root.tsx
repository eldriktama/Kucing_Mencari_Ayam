import React from 'react';
import {Composition} from 'remotion';
import {KucingMencariAyam} from './Video';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="KucingMencariAyam"
    component={KucingMencariAyam}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
  />
);
