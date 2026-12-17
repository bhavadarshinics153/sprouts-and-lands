import { ArrowDown, CalendarCheck } from 'lucide-react';
import { CHARACTERS, OFFICIAL_ASSETS } from '../data/gameData';
import { CharacterSprite } from '../components/CharacterSprite';
import { ResilientImage } from '../components/ResilientImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b-2 border-[#c49a6c]/60 bg-[#353738]"
    >
      {/* Full promotional backdrop */}
      <div className="relative min-h-[600px] sm:min-h-[680px] flex items-center">
        <ResilientImage
          src={OFFICIAL_ASSETS.promo.goldenGarden}
          alt="Sprouts and Lands golden-hour valley with all five companions tending glowing sprouts"
          loading="eager"
          fallbackTitle="Sprouts and Lands"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Measured warm scrim for readable typography over pixel artwork */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#faf7eb]/82 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#faf7eb] lg:via-[#faf7eb]/92 lg:to-[#faf7eb]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#faf7eb] via-[#faf7eb]/70 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 max-w-2xl">
              {/* Official Game Logo + Studio label */}
              <div className="mb-4 flex items-center gap-4">
                <ResilientImage
                  src={OFFICIAL_ASSETS.logo}
                  alt="Sprouts and Lands official crest logo"
                  loading="eager"
                  className="h-20 sm:h-24 w-auto object-contain drop-shadow-md animate-sprout-float"
                />
                <div className="text-sm text-[#566560] font-serif-body">
                  <span className="font-semibold text-[#353738]">Mosslight Studio</span>
                  <span aria-hidden="true"> · </span>
                  <span>24 February 2027</span>
                </div>
              </div>

              <h1
                className="font-pixel font-bold tracking-tight text-[#353738] leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.4vw, 3.9rem)',
                  textWrap: 'balance',
                }}
              >
                SPROUTS AND LANDS
              </h1>

              <p className="mt-2 font-pixel text-xl sm:text-2xl font-semibold text-[#566560]">
                Small Sprouts. Big Adventures.
              </p>

              <p className="mt-4 font-serif-body text-base sm:text-lg text-[#474a4b] max-w-[60ch] leading-relaxed">
                Step into a whimsical world where tiny sprouts hold extraordinary
                magic. Explore peaceful lands, meet charming companions, nurture
                glowing gardens, and discover the beauty hidden in every corner.
              </p>

              {/* Three Highlights — clean unboxed typography */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:text-base font-pixel font-semibold text-[#566560]">
                <span>Cozy Pixel Adventure</span>
                <span aria-hidden="true" className="text-[#aa7959]">·</span>
                <span>Five Unique Companions</span>
                <span aria-hidden="true" className="text-[#aa7959]">·</span>
                <span>Free to Play</span>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="pixel-btn-primary inline-flex items-center gap-2 rounded-md px-6 py-3 font-pixel text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>EXPLORE THE WORLD</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('prebook')}
                  className="pixel-btn-secondary inline-flex items-center gap-2 rounded-md px-6 py-3 font-pixel text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>PRE-BOOK FREE</span>
                </button>
              </div>
            </div>

            {/* Subtle companion parade preview card on wide screens */}
            <div className="hidden lg:flex lg:col-span-5 justify-end">
              <div className="pixel-card rounded-xl px-5 py-4 bg-[#faf7eb]/92 max-w-md">
                <p className="font-pixel text-sm font-semibold text-[#566560] mb-2">
                  Meet Your Five Meadow Companions
                </p>
                <div className="grid grid-cols-5 gap-2 items-end">
                  {CHARACTERS.map((char) => (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => onNavigate('characters')}
                      title={`Meet ${char.name} (${char.companionName})`}
                      className="flex flex-col items-center gap-1 rounded-md p-1.5 hover:bg-[#f3e5c2] transition-colors cursor-pointer"
                    >
                      <CharacterSprite
                        character={char}
                        pose="front"
                        sizeClass="w-12 h-12"
                        animate={true}
                      />
                      <span className="font-pixel text-xs text-[#353738] whitespace-nowrap">
                        {char.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
