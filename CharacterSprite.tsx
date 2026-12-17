import { useEffect, useId, useState } from 'react';
import type { CharacterPoseKey, CharacterProfile } from '../data/gameData';

interface CharacterSpriteProps {
  character: CharacterProfile;
  pose: CharacterPoseKey;
  sizeClass?: string;
  animate?: boolean;
  onReact?: () => void;
}

export function CharacterSprite({
  character,
  pose,
  sizeClass = 'w-28 h-28',
  animate = true,
  onReact,
}: CharacterSpriteProps) {
  const [walkStep, setWalkStep] = useState(0);
  const clipId = useId();
  const box = character.poses[pose];

  useEffect(() => {
    if (!animate || pose !== 'walking') {
      setWalkStep(0);
      return;
    }
    const timer = window.setInterval(() => {
      setWalkStep((prev) => (prev + 1) % 2);
    }, 320);
    return () => window.clearInterval(timer);
  }, [animate, pose]);

  const animClass = !animate
    ? ''
    : pose === 'walking'
      ? 'animate-sprite-walk'
      : 'animate-sprite-idle';

  const flipCenterX = box.x + box.w / 2;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none overflow-hidden ${sizeClass} ${animClass}`}
      onClick={onReact}
    >
      <svg
        viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
        className="w-full h-full overflow-hidden drop-shadow-[0_6px_8px_rgba(53,55,56,0.18)]"
        role="img"
        aria-label={`${character.name} (${character.companionName}) — ${pose} pose`}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={box.x} y={box.y} width={box.w} height={box.h} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <g
            transform={
              pose === 'walking' && walkStep === 1
                ? `translate(${flipCenterX * 2}, 0) scale(-1, 1)`
                : undefined
            }
          >
            <image
              href={character.sheetUrl}
              x={0}
              y={0}
              width={character.sheetWidth}
              height={character.sheetHeight}
              style={{ imageRendering: 'pixelated' }}
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
