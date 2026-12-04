import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioPlayer({ isPlaying, hasError, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Matikan musik latar' : 'Putar musik latar'}
      title={
        hasError
          ? 'File musik belum tersedia di public/assets/music/christmas-bgm.mp3'
          : isPlaying
          ? 'Matikan Musik'
          : 'Putar Musik'
      }
      className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold-200/70 bg-white/95 text-crimson-800 shadow-xl shadow-black/40 backdrop-blur transition hover:scale-105"
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5 animate-pulse" />
      ) : (
        <VolumeX className="h-5 w-5 opacity-70" />
      )}
    </button>
  );
}
