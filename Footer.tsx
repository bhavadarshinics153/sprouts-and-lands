import { NAV_ITEMS } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { OFFICIAL_ASSETS, RELEASE_INFO } from '../data/gameData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t-2 border-[#c49a6c] bg-[#f3e5c2] text-[#353738]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <ResilientImage
                src={OFFICIAL_ASSETS.logo}
                alt="Sprouts and Lands logo"
                className="h-12 w-auto object-contain"
              />
              <div>
                <h2 className="font-pixel text-xl font-bold text-[#353738]">
                  SPROUTS AND LANDS
                </h2>
                <p className="font-serif-body text-xs text-[#645552]">
                  Developed by {RELEASE_INFO.developer}
                </p>
              </div>
            </div>

            <p className="font-serif-body text-sm sm:text-base text-[#474a4b] max-w-sm leading-relaxed">
              A cozy, whimsical pixel-art adventure where tiny sprouts hold
              extraordinary magic. Free to play on Steam and Epic Games Store.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-pixel text-sm font-bold text-[#353738]">
              Explore Site
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-serif-body">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#474a4b] hover:text-[#353738] hover:underline underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#prebook"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('prebook');
                  }}
                  className="font-semibold text-[#566560] hover:text-[#353738] hover:underline underline-offset-4"
                >
                  Pre-book Free
                </a>
              </li>
            </ul>
          </div>

          {/* Launch & Social Channels */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <h3 className="font-pixel text-sm font-bold text-[#353738]">
                Launch Details
              </h3>
              <p className="mt-2 font-serif-body text-sm text-[#474a4b]">
                {RELEASE_INFO.releaseDateLabel} · {RELEASE_INFO.releaseTimeLabel}
              </p>
              <p className="font-serif-body text-sm text-[#474a4b]">
                {RELEASE_INFO.price} · {RELEASE_INFO.gameMode} · Steam & Epic Games Store
              </p>
            </div>

            <div>
              <h3 className="font-pixel text-sm font-bold text-[#353738]">
                Studio Channels (Placeholders)
              </h3>
              <p className="mt-2 font-serif-body text-sm text-[#645552]">
                Discord Community · X / @MosslightStudio · YouTube Devlogs · Press Kit
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-[#c49a6c]/70 pt-6 text-xs sm:text-sm font-serif-body text-[#645552]">
          <p>© 2026 {RELEASE_INFO.developer}. All rights reserved for Sprouts and Lands.</p>
          <p>Free-to-play cozy pixel-art adventure.</p>
        </div>
      </div>
    </footer>
  );
}
