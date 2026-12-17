import { useState } from 'react';
import { Footprints, Sparkles, UserRound } from 'lucide-react';
import {
  CHARACTERS,
  type CharacterPoseKey,
  type CharacterProfile,
} from '../data/gameData';
import { CharacterSprite } from '../components/CharacterSprite';

const POSE_OPTIONS: {
  key: CharacterPoseKey;
  label: string;
}[] = [
  { key: 'front', label: 'Front Facing' },
  { key: 'side', label: 'Side View' },
  { key: 'walking', label: 'Walking' },
];

export function CharactersSection() {
  const [selectedId, setSelectedId] = useState<CharacterProfile['id']>('pink');
  const [pose, setPose] = useState<CharacterPoseKey>('front');
  const [reactionTick, setReactionTick] = useState(0);

  const activeCharacter =
    CHARACTERS.find((c) => c.id === selectedId) ?? CHARACTERS[0];

  const handleSelectCharacter = (id: CharacterProfile['id']) => {
    setSelectedId(id);
    setReactionTick((t) => t + 1);
  };

  const handleStageClick = () => {
    setReactionTick((t) => t + 1);
  };

  return (
    <section
      id="characters"
      className="py-16 sm:py-20 bg-[#f6f2df] border-y-2 border-[#dcb98a]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-pixel text-sm font-semibold text-[#67835c] tracking-wide">
            Companion Cast
          </p>
          <h2
            className="mt-2 font-pixel font-bold text-[#353738]"
            style={{
              fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            Meet the Five Companions
          </h2>
          <p className="mt-3 font-serif-body text-base text-[#474a4b]">
            Select any companion below to inspect their front, side, and walking
            poses, or click them on the meadow stage for a friendly reaction.
          </p>
        </div>

        {/* 5 Character Selector Cards */}
        <div
          role="listbox"
          aria-label="Choose a companion"
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {CHARACTERS.map((char) => {
            const isSelected = char.id === activeCharacter.id;
            return (
              <button
                key={char.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelectCharacter(char.id)}
                className={`group flex flex-col items-center rounded-xl border-2 p-4 text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#faf7eb] border-[#353738] shadow-[0_5px_0_#353738] -translate-y-1'
                    : 'bg-[#faf7eb]/75 border-[#c49a6c] hover:bg-[#faf7eb] hover:border-[#8c7369]'
                }`}
              >
                <div
                  className="flex h-24 w-24 items-center justify-center rounded-lg border border-[#dcb98a]"
                  style={{ backgroundColor: char.softBg }}
                >
                  <CharacterSprite
                    character={char}
                    pose="front"
                    sizeClass="w-20 h-20"
                    animate={isSelected}
                  />
                </div>

                <span className="mt-3 font-pixel text-lg font-bold text-[#353738]">
                  {char.name}
                </span>
                <span className="font-serif-body text-xs text-[#645552]">
                  {char.companionName} · {char.roleTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage & Details Panel */}
        <div className="mt-8 pixel-card rounded-xl p-5 sm:p-8 bg-[#faf7eb]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Meadow Stage */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={handleStageClick}
                aria-label={`Interact with ${activeCharacter.name} (${activeCharacter.companionName})`}
                className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#8c7369] p-6 sm:p-8 min-h-[280px] sm:min-h-[320px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67835c]"
                style={{ backgroundColor: activeCharacter.softBg }}
              >
                {/* Ground shadow / grassy patch */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-8 h-6 w-40 rounded-full bg-[#67835c]/20 blur-[1px]"
                />

                {/* Click reaction bubble */}
                {reactionTick > 0 && (
                  <div
                    key={reactionTick}
                    aria-live="polite"
                    className="animate-reaction-pop pointer-events-none absolute top-6 z-20 rounded-md border-2 border-[#353738] bg-[#faf7eb] px-3 py-1 font-pixel text-sm font-semibold text-[#353738] shadow-sm"
                  >
                    <span className="mr-1.5" aria-hidden="true">
                      {activeCharacter.reactionEmoji}
                    </span>
                    {activeCharacter.reactionText}
                  </div>
                )}

                <CharacterSprite
                  character={activeCharacter}
                  pose={pose}
                  sizeClass="w-40 h-40 sm:w-48 sm:h-48"
                  animate={true}
                />

                <span className="mt-4 inline-flex items-center gap-1.5 font-serif-body text-xs text-[#645552]">
                  <Sparkles className="h-3.5 w-3.5 text-[#67835c]" aria-hidden="true" />
                  Click {activeCharacter.name} to greet
                </span>
              </button>
            </div>

            {/* Character Info & Pose Controls */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-pixel text-2xl sm:text-3xl font-bold text-[#353738]">
                    {activeCharacter.name}
                  </h3>
                  <span className="font-serif-body text-sm sm:text-base text-[#645552]">
                    Known as {activeCharacter.companionName} · {activeCharacter.roleTitle}
                  </span>
                </div>

                <p className="mt-4 font-serif-body text-base sm:text-lg text-[#474a4b] leading-relaxed">
                  {activeCharacter.description}
                </p>

                <div className="mt-5 rounded-lg border border-[#dcb98a] bg-[#f6f2df] px-4 py-3">
                  <p className="font-pixel text-xs font-semibold text-[#566560]">
                    Favorite Pastime
                  </p>
                  <p className="mt-0.5 font-serif-body text-sm sm:text-base text-[#353738]">
                    {activeCharacter.favoriteActivity}
                  </p>
                </div>
              </div>

              {/* Mandatory Pose-Switching Interaction */}
              <div className="border-t border-[#dcb98a]/70 pt-5">
                <p className="font-pixel text-sm font-semibold text-[#353738] mb-3">
                  Inspect Character Pose
                </p>

                <div
                  role="group"
                  aria-label="Character pose switcher"
                  className="flex flex-wrap gap-2.5"
                >
                  {POSE_OPTIONS.map((option) => {
                    const active = pose === option.key;
                    const Icon =
                      option.key === 'walking' ? Footprints : UserRound;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPose(option.key)}
                        className={`inline-flex items-center gap-2 rounded-md px-4 py-2 font-pixel text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                          active
                            ? 'pixel-btn-primary'
                            : 'pixel-btn-secondary'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 font-serif-body text-xs sm:text-sm text-[#645552]">
                  {pose === 'walking'
                    ? `${activeCharacter.name} is strolling across the meadow in animated walking cycle.`
                    : pose === 'side'
                      ? `Showing ${activeCharacter.name}'s side profile sprite.`
                      : `Showing ${activeCharacter.name}'s front-facing idle animation.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
