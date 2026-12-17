import { Compass, HeartHandshake, Sprout, Trees } from 'lucide-react';
import { GAME_FEATURES, type GameFeature } from '../data/gameData';
import { ResilientImage } from '../components/ResilientImage';

function FeatureIcon({ type }: { type: GameFeature['iconType'] }) {
  const props = { className: 'h-5 w-5 text-[#566560]', 'aria-hidden': true as const };
  switch (type) {
    case 'world':
      return <Trees {...props} />;
    case 'companions':
      return <HeartHandshake {...props} />;
    case 'sprout':
      return <Sprout {...props} />;
    case 'compass':
      return <Compass {...props} />;
  }
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-20 bg-[#faf7eb]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-pixel text-sm font-semibold text-[#67835c] tracking-wide">
              Game Features
            </p>
            <h2
              className="mt-2 font-pixel font-bold text-[#353738]"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Crafted for Peaceful Wonder
            </h2>
          </div>
          <p className="font-serif-body text-sm sm:text-base text-[#645552] max-w-md">
            Every hill, stream, and sprout bed invites unhurried discovery alongside
            your five loyal companions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {GAME_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="group pixel-card rounded-xl overflow-hidden bg-[#faf7eb] transition-transform duration-200 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative overflow-hidden border-b-2 border-[#c49a6c] aspect-video bg-[#f3e5c2]">
                <ResilientImage
                  src={feature.artworkUrl}
                  alt={feature.artworkAlt}
                  fallbackTitle={feature.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-num text-xs font-bold text-[#67835c]">
                      Feature {feature.number}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#c49a6c] bg-[#f3e5c2]">
                      <FeatureIcon type={feature.iconType} />
                    </span>
                  </div>

                  <h3 className="mt-3 font-pixel text-xl font-bold text-[#353738]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 font-serif-body text-base text-[#474a4b] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
