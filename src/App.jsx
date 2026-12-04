import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { INVITATION_DATA } from './data/invitationData';
import CoverModal from './components/CoverModal';
import SnowfallCanvas from './components/SnowfallCanvas';
import AudioPlayer from './components/AudioPlayer';
import LogoPair from './components/LogoPair';
import {
  HangingOrnaments,
  GoldenLineArtBackdrop,
} from './components/ChristmasDecor';
import BibleThemeSection from './components/BibleThemeSection';
import EventDetailsSection from './components/EventDetailsSection';
import LocationSection from './components/LocationSection';
import GallerySection from './components/GallerySection';
import RsvpSection from './components/RsvpSection';
import CommitteeFooter from './components/CommitteeFooter';

const TOTAL_SLIDES = 7;

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const touchStartX = useRef(null);

  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('to')?.trim() || '';
  }, []);

  const playAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(false);
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  const handleOpenInvitation = () => {
    playAudio();
    setIsOpened(true);
    setCurrentSlide(0);
  };

  const handleToggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (audioError) {
        audio.load();
      }
      playAudio();
    }
  };

  const goNext = () => {
    setCurrentSlide((prev) => (prev < TOTAL_SLIDES - 1 ? prev + 1 : prev));
  };

  const goPrev = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  };

  // Tap screen anywhere (except interactive controls) to advance to next page
  const handleContainerClick = (e) => {
    const interactive = e.target.closest(
      'button, a, input, select, textarea, iframe, [data-no-tap-next="true"]'
    );
    if (interactive) return;
    if (currentSlide < TOTAL_SLIDES - 1) {
      goNext();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diffX) < 50) return;
    if (diffX > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return (
          <header className="flex flex-1 flex-col items-center justify-center px-6 py-6 text-center">
            <div className="animate-float-gentle mb-5 flex justify-center">
              <LogoPair />
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-200">
              {INVITATION_DATA.organization}
            </p>
            <p className="mt-1 text-xs font-medium text-gold-100/85">
              {INVITATION_DATA.company} • {INVITATION_DATA.units}
            </p>

            <h1 className="mt-5 font-script text-4xl leading-snug text-white drop-shadow">
              Perayaan Natal &amp;
              <span className="block">Persekutuan Kasih</span>
            </h1>

            <p className="mt-5 font-serif text-sm italic leading-relaxed text-gold-100/90">
              &ldquo;{INVITATION_DATA.greeting} {INVITATION_DATA.openingBody}&rdquo;
            </p>
          </header>
        );
      case 1:
        return (
          <div className="flex flex-1 flex-col justify-center">
            <BibleThemeSection />
          </div>
        );
      case 2:
        return (
          <div className="flex flex-1 flex-col justify-center">
            <EventDetailsSection />
          </div>
        );
      case 3:
        return (
          <div className="flex flex-1 flex-col justify-center">
            <LocationSection />
          </div>
        );
      case 4:
        return (
          <div className="flex flex-1 flex-col justify-center">
            <GallerySection />
          </div>
        );
      case 5:
        return (
          <div className="flex flex-1 flex-col justify-center" data-no-tap-next="true">
            <RsvpSection defaultName={guestName} />
          </div>
        );
      case 6:
        return (
          <div className="flex flex-1 flex-col justify-center">
            <CommitteeFooter />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen bg-crimson-950 text-gold-100">
      {/* Native Audio Element for reliable iOS/Android playback */}
      <audio
        ref={audioRef}
        src={INVITATION_DATA.audioUrl}
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setAudioError(true);
          setIsPlaying(false);
        }}
      />

      {/* Golden Reindeer & Snowflake Line-Art Backdrop */}
      <GoldenLineArtBackdrop />

      {/* Snowfall Animation */}
      <SnowfallCanvas />

      {/* Tap-to-Open Cover */}
      <CoverModal
        guestName={guestName}
        isOpen={isOpened}
        onOpen={handleOpenInvitation}
      />

      {/* Floating Audio Button */}
      {isOpened && (
        <AudioPlayer
          isPlaying={isPlaying}
          hasError={audioError}
          onToggle={handleToggleAudio}
        />
      )}

      {/* Mobile-First Page-by-Page Slide Shell */}
      <main
        onClick={handleContainerClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 mx-auto flex h-[100dvh] max-w-md cursor-pointer flex-col overflow-y-auto overscroll-y-none border-x border-gold-300/20 bg-gradient-to-b from-crimson-800/95 via-crimson-900/95 to-crimson-950/95 pb-20 shadow-2xl select-none"
      >
        {/* Top Hanging Gold Ornaments */}
        <HangingOrnaments compact />

        {/* Animated Slide Content */}
        <div
          key={currentSlide}
          className="animate-page-enter flex flex-1 flex-col justify-center"
        >
          {renderSlide()}
        </div>

        {/* Bottom Slide Controls */}
        {isOpened && (
          <nav
            aria-label="Navigasi halaman undangan"
            className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-gold-300/35 bg-crimson-950/90 px-3.5 py-2 shadow-xl backdrop-blur-md"
          >
            <button
              type="button"
              onClick={goPrev}
              disabled={currentSlide === 0}
              aria-label="Halaman sebelumnya"
              className="flex h-7 w-7 items-center justify-center rounded-full text-gold-200 transition hover:bg-white/10 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Halaman ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentSlide
                      ? 'w-5 bg-gold-300'
                      : 'w-2 bg-gold-100/35 hover:bg-gold-100/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={currentSlide === TOTAL_SLIDES - 1}
              aria-label="Halaman berikutnya"
              className="flex h-7 w-7 items-center justify-center rounded-full text-gold-200 transition hover:bg-white/10 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}
      </main>
    </div>
  );
}
