import { useMemo, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { GAMEPLAY_SCREENSHOTS } from '../data/gameData';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';
import { ResilientImage } from '../components/ResilientImage';

export function GameplaySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      GAMEPLAY_SCREENSHOTS.map((shot, idx) => ({
        id: shot.id,
        title: shot.title,
        subtitle: `Screenshot ${String(idx + 1).padStart(2, '0')}`,
        description: shot.caption,
        imageUrl: shot.imageUrl,
        alt: shot.alt,
      })),
    []
  );

  return (
    <section id="gameplay" className="py-16 sm:py-20 bg-[#faf7eb]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-pixel text-sm font-semibold text-[#67835c] tracking-wide">
              In-Game Preview
            </p>
            <h2
              className="mt-2 font-pixel font-bold text-[#353738]"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Gameplay Gallery
            </h2>
          </div>
          <p className="font-serif-body text-sm sm:text-base text-[#645552] max-w-md">
            Click any captured frame to enlarge it, cycle with Prev/Next, or use
            your keyboard arrow keys.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GAMEPLAY_SCREENSHOTS.map((shot, index) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group pixel-card rounded-xl overflow-hidden bg-[#f6f2df] text-left transition-transform duration-200 hover:-translate-y-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67835c]"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden border-b-2 border-[#c49a6c] bg-[#353738]/10">
                <ResilientImage
                  src={shot.imageUrl}
                  alt={shot.alt}
                  fallbackTitle={shot.title}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-[#faf7eb]/70 bg-[#353738]/85 px-2.5 py-1 font-pixel text-xs text-[#faf7eb] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  Enlarge
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <span className="font-mono-num text-xs text-[#67835c]">
                  Frame {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-1 font-pixel text-lg font-bold text-[#353738]">
                  {shot.title}
                </h3>
                <p className="mt-1.5 font-serif-body text-sm text-[#474a4b] leading-snug">
                  {shot.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={(idx) => setActiveIndex(idx)}
      />
    </section>
  );
}
