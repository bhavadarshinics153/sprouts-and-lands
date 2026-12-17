import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { WORLD_ENVIRONMENTS } from '../data/gameData';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';
import { ResilientImage } from '../components/ResilientImage';

export function WorldsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      WORLD_ENVIRONMENTS.map((env) => ({
        id: env.id,
        title: env.title,
        subtitle: env.timeOfDay,
        description: env.description,
        imageUrl: env.imageUrl,
        alt: env.alt,
      })),
    []
  );

  return (
    <section
      id="worlds"
      className="py-16 sm:py-20 bg-[#f6f2df] border-y-2 border-[#dcb98a]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-pixel text-sm font-semibold text-[#67835c] tracking-wide">
              Environments
            </p>
            <h2
              className="mt-2 font-pixel font-bold text-[#353738]"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Explore the Worlds
            </h2>
          </div>
          <p className="font-serif-body text-sm sm:text-base text-[#645552] max-w-md">
            Select any landscape below to inspect the full illustration and step
            through all four regions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {WORLD_ENVIRONMENTS.map((env, index) => (
            <button
              key={env.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group pixel-card rounded-xl overflow-hidden bg-[#faf7eb] text-left transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67835c]"
            >
              <div className="relative aspect-video overflow-hidden border-b-2 border-[#c49a6c] bg-[#353738]/10">
                <ResilientImage
                  src={env.imageUrl}
                  alt={env.alt}
                  fallbackTitle={env.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#353738]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-[#faf7eb]/70 bg-[#353738]/85 px-2.5 py-1 font-pixel text-xs text-[#faf7eb] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview World
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-[#645552]">
                  <span className="font-pixel font-semibold text-[#67835c]">
                    {env.timeOfDay}
                  </span>
                  <span className="font-mono-num">
                    Region {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-1.5 font-pixel text-xl font-bold text-[#353738]">
                  {env.title}
                </h3>
                <p className="mt-2 font-serif-body text-sm sm:text-base text-[#474a4b] leading-relaxed">
                  {env.description}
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
