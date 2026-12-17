import { useState } from 'react';
import { OFFICIAL_ASSETS } from '../data/gameData';
import { ResilientImage } from '../components/ResilientImage';

const PROMO_GALLERY = [
  {
    id: 'meadow-trail',
    title: 'Morning Trail Adventure',
    caption: 'Five companions setting off along winding hillside paths toward distant windmills.',
    url: OFFICIAL_ASSETS.promo.meadowTrail,
  },
  {
    id: 'golden-garden',
    title: 'Sunset Sprout Garden',
    caption: 'Tending glowing seedlings, gathering harvests, and lighting lanterns at dusk.',
    url: OFFICIAL_ASSETS.promo.goldenGarden,
  },
  {
    id: 'sunny-hill',
    title: 'Sunlit Sprout Meadow',
    caption: 'Breezy sunlit slopes where giant sprouts reach toward drifting clouds.',
    url: OFFICIAL_ASSETS.promo.sunnyHill,
  },
  {
    id: 'starry-oak',
    title: 'Starlight Beneath the Oak',
    caption: 'Peaceful firefly nights shared together beneath the great valley oak.',
    url: OFFICIAL_ASSETS.promo.starryOak,
  },
] as const;

export function AboutSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentArt = PROMO_GALLERY[selectedIdx];

  return (
    <section id="about" className="py-16 sm:py-20 bg-[#faf7eb]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Split Left: Story & Core Pillars */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="font-pixel text-sm font-semibold text-[#67835c] tracking-wide">
              About the Game
            </p>
            <h2
              className="mt-2 font-pixel font-bold text-[#353738] leading-tight"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              A Cozy Pixel World Built on Care and Curiosity
            </h2>

            <p className="mt-4 font-serif-body text-base sm:text-lg text-[#474a4b] leading-relaxed">
              <strong className="font-semibold text-[#353738]">SPROUTS AND LANDS</strong> is a
              cozy, whimsical pixel-art adventure where players explore vibrant
              lands alongside five colorful companions.
            </p>

            <div className="mt-7 space-y-5 border-t border-[#dcb98a]/70 pt-6">
              <div>
                <h3 className="font-pixel text-lg font-semibold text-[#353738]">
                  01. Handcrafted Exploration
                </h3>
                <p className="mt-1 font-serif-body text-sm sm:text-base text-[#474a4b]">
                  Wander unhurried dirt paths, cross wooden stream bridges, and
                  discover lantern-lit groves at your own comfortable pace.
                </p>
              </div>

              <div>
                <h3 className="font-pixel text-lg font-semibold text-[#353738]">
                  02. Growing and Nurturing
                </h3>
                <p className="mt-1 font-serif-body text-sm sm:text-base text-[#474a4b]">
                  Plant Green Sprouts, rare Sun Sprouts, and Moon Blooms, water
                  terraced beds, and watch bare soil flourish into living scenery.
                </p>
              </div>

              <div>
                <h3 className="font-pixel text-lg font-semibold text-[#353738]">
                  03. Friendship and Discovery
                </h3>
                <p className="mt-1 font-serif-body text-sm sm:text-base text-[#474a4b]">
                  Share every harvest, twilight gathering, and quiet hillside walk
                  with Pink, Light Blue, Black, Yellow, and Rainbow.
                </p>
              </div>
            </div>
          </div>

          {/* Split Right: Promotional Artwork Showcase */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="pixel-card rounded-xl p-3 sm:p-4 bg-[#f3e5c2] flex-1 flex flex-col">
              <div className="relative overflow-hidden rounded-lg border-2 border-[#8c7369] bg-[#353738]/10 aspect-video">
                <ResilientImage
                  src={currentArt.url}
                  alt={currentArt.title}
                  loading="eager"
                  fallbackTitle={currentArt.title}
                  className="h-full w-full object-cover transition-opacity duration-200"
                />
              </div>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <div>
                  <h3 className="font-pixel text-base sm:text-lg font-bold text-[#353738]">
                    {currentArt.title}
                  </h3>
                  <p className="font-serif-body text-sm text-[#474a4b]">
                    {currentArt.caption}
                  </p>
                </div>
                <span className="font-mono-num text-xs text-[#645552] shrink-0">
                  Artwork {String(selectedIdx + 1).padStart(2, '0')} / 04
                </span>
              </div>
            </div>

            {/* Thumbnail Selector for all 4 Promotional Artworks */}
            <div
              role="tablist"
              aria-label="Promotional artwork selector"
              className="grid grid-cols-4 gap-2.5 sm:gap-3"
            >
              {PROMO_GALLERY.map((art, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={art.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View ${art.title}`}
                    onClick={() => setSelectedIdx(idx)}
                    className={`group overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-[#566560] ring-2 ring-[#8db15d] -translate-y-0.5'
                        : 'border-[#c49a6c] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={art.url}
                      alt={art.title}
                      className="aspect-video w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
