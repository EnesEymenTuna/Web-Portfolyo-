import { motion } from 'motion/react';
import { profileConfig } from '../data/portfolioData';
import { RedPushpin } from './RedPushpin';

interface PaperclipPhotoProps {
  caption: string;
  placeholderHint: string;
}

export function PaperclipPhoto({ caption, placeholderHint }: PaperclipPhotoProps) {
  const hasPhoto = profileConfig.photoUrl.trim().length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, rotate: -2.4 }}
      animate={{ opacity: 1, rotate: -1.5 }}
      transition={{ duration: 0.4 }}
      className="relative mt-6 w-56 bg-[#FFFDF7] p-3 pb-5 shadow-[3px_6px_14px_rgba(30,35,42,0.18)] ring-1 ring-paper-ink/20 dark:bg-[#163158] dark:shadow-[4px_8px_20px_rgba(0,0,0,0.48)] dark:ring-blueprint-accent/40"
    >
      {/* 3D Side-Angled Red Pushpin pinning the top edge of the Polaroid */}
      <div className="pointer-events-none absolute -top-10 left-1/2 z-20 -translate-x-1/2">
        <RedPushpin />
      </div>

      {hasPhoto ? (
        <img
          src={profileConfig.photoUrl}
          alt={profileConfig.fullName}
          className="h-48 w-full rounded-sm border border-paper-ink/15 object-cover dark:border-blueprint-accent/30"
        />
      ) : (
        <div className="flex h-48 w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-paper-ink/30 bg-paper-soft/75 p-4 text-center dark:border-blueprint-accent/40 dark:bg-blueprint-bg/60">
          <svg
            width="42"
            height="42"
            viewBox="0 0 48 48"
            fill="none"
            className="text-paper-blueink/65 dark:text-blueprint-accent/80"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="18"
              r="7.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M11 39C12.5 31 17.5 28 24 28C30.5 28 35.5 31 37 39"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="whitespace-pre-line font-hand text-xl leading-tight text-paper-muted dark:text-blueprint-muted">
            {placeholderHint}
          </span>
        </div>
      )}

      <p className="mt-2.5 text-center font-hand text-2xl font-bold text-paper-ink dark:text-blueprint-ink">
        {caption}
      </p>
    </motion.div>
  );
}
