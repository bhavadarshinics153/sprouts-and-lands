import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  imageUrl: string;
  alt: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null || !current) return null;

  const goPrev = () => {
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    onSelectIndex((activeIndex + 1) % items.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#353738]/80 p-3 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-4xl max-h-[92vh] flex-col overflow-hidden rounded-xl border-2 border-[#8c7369] bg-[#faf7eb] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#dcb98a] bg-[#f3e5c2] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h3 className="font-pixel text-lg sm:text-xl font-bold text-[#353738] truncate">
              {current.title}
            </h3>
            <p className="font-mono-num text-xs text-[#645552]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
              {current.subtitle ? ` · ${current.subtitle}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-[#645552] bg-[#faf7eb] text-[#353738] hover:bg-[#f7ebaa] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative flex flex-1 items-center justify-center bg-[#353738]/5 p-3 sm:p-5 overflow-hidden">
          <ResilientImage
            src={current.imageUrl}
            alt={current.alt}
            loading="eager"
            fallbackTitle={current.title}
            className="max-h-[58vh] w-auto max-w-full rounded-lg border-2 border-[#8c7369] object-contain shadow-md"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-[#353738] bg-[#faf7eb]/95 text-[#353738] shadow-md hover:bg-[#f7ebaa] transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-[#353738] bg-[#faf7eb]/95 text-[#353738] shadow-md hover:bg-[#f7ebaa] transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Caption footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t-2 border-[#dcb98a] bg-[#f6f2df] px-4 py-3 sm:px-6">
          <p className="font-serif-body text-sm sm:text-base text-[#474a4b]">
            {current.description}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              className="pixel-btn-secondary rounded-md px-3 py-1.5 font-pixel text-sm"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={goNext}
              className="pixel-btn-secondary rounded-md px-3 py-1.5 font-pixel text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
