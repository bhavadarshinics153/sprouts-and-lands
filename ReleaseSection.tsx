import { useEffect, useState } from 'react';
import { Calendar, Clock, Gamepad2, Monitor, Sparkles } from 'lucide-react';
import { RELEASE_INFO } from '../data/gameData';
import { calculateCountdown, padTwoDigits } from '../utils/countdown';

interface ReleaseSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function ReleaseSection({ onNavigate }: ReleaseSectionProps) {
  const [countdown, setCountdown] = useState(() => calculateCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(countdown.days) },
    { label: 'Hours', value: padTwoDigits(countdown.hours) },
    { label: 'Minutes', value: padTwoDigits(countdown.minutes) },
    { label: 'Seconds', value: padTwoDigits(countdown.seconds) },
  ];

  const details = [
    { label: 'Game', value: RELEASE_INFO.game },
    { label: 'Developer', value: RELEASE_INFO.developer },
    { label: 'Genre', value: RELEASE_INFO.genre },
    { label: 'Release Date', value: RELEASE_INFO.releaseDateLabel },
    { label: 'Release Time', value: RELEASE_INFO.releaseTimeLabel },
    { label: 'Platforms', value: RELEASE_INFO.platforms.join(' and ') },
    { label: 'Price', value: RELEASE_INFO.price },
    { label: 'Game Mode', value: RELEASE_INFO.gameMode },
  ];

  return (
    <section id="release" className="py-16 sm:py-20 bg-[#faf7eb]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pixel-card rounded-2xl p-6 sm:p-10 bg-[#f3e5c2]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Countdown & CTA */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 font-pixel text-sm font-semibold text-[#566560]">
                <Calendar className="h-4 w-4 text-[#67835c]" aria-hidden="true" />
                <span>Official Release Countdown</span>
              </div>

              <h2
                className="mt-2 font-pixel font-bold text-[#353738]"
                style={{
                  fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                  textWrap: 'balance',
                }}
              >
                Arriving 24 February 2027
              </h2>

              <p className="mt-2 font-serif-body text-base text-[#474a4b]">
                Global digital release at{' '}
                <strong className="text-[#353738]">3:30 PM IST</strong>, free to
                play on Steam and Epic Games Store.
              </p>

              {/* Dynamic Live Countdown Grid */}
              <div
                aria-label="Countdown to launch"
                data-testid="release-countdown"
                className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-4"
              >
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border-2 border-[#8c7369] bg-[#faf7eb] px-2 py-3.5 sm:py-4 text-center shadow-xs"
                  >
                    <span className="block font-mono-num text-2xl sm:text-3xl font-bold text-[#353738]">
                      {unit.value}
                    </span>
                    <span className="mt-1 block font-pixel text-xs sm:text-sm text-[#645552]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action & Upcoming Store Placeholders */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('prebook')}
                  className="pixel-btn-primary inline-flex items-center gap-2 rounded-md px-5 py-3 font-pixel text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Pre-Book Your Free Copy</span>
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-serif-body text-[#566560]">
                <span className="inline-flex items-center gap-1.5">
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                  <span>Steam Store Page (Upcoming Release)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                  <span>Epic Games Store Page (Upcoming Release)</span>
                </span>
              </div>
            </div>

            {/* Right: Official Fact Sheet */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border-2 border-[#8c7369] bg-[#faf7eb] p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#dcb98a] pb-3">
                  <h3 className="font-pixel text-lg font-bold text-[#353738]">
                    Release Information
                  </h3>
                  <span className="inline-flex items-center gap-1 font-mono-num text-xs text-[#67835c] font-semibold">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    IST +05:30
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-[#dcb98a]/60">
                  {details.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm sm:text-base"
                    >
                      <dt className="font-pixel text-sm text-[#645552]">
                        {item.label}
                      </dt>
                      <dd className="font-serif-body font-semibold text-[#353738] text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
