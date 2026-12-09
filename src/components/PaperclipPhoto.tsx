import { motion } from 'motion/react';
import { profileConfig } from '../data/portfolioData';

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
      className="relative w-56 bg-[#FFFDF7] p-3 pb-5 shadow-[3px_6px_14px_rgba(30,35,42,0.18)] ring-1 ring-paper-ink/20 dark:bg-[#163158] dark:shadow-[4px_8px_20px_rgba(0,0,0,0.48)] dark:ring-blueprint-accent/40"
    >
      {/* Realistic Metallic Staple pinning the top-left corner of the Polaroid */}
      <svg
        width="44"
        height="22"
        viewBox="0 0 44 22"
        fill="none"
        className="pointer-events-none absolute -left-2 top-2.5 z-20 -rotate-[38deg] drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="staple-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        {/* Two tiny dark staple puncture holes in the card paper */}
        <circle cx="8" cy="11" r="2.2" fill="#1E232A" opacity="0.65" />
        <circle cx="36" cy="11" r="2.2" fill="#1E232A" opacity="0.65" />
        {/* Beveled steel staple bar */}
        <rect
          x="7.5"
          y="8.4"
          width="29"
          height="5.2"
          rx="1.8"
          fill="url(#staple-metal)"
          stroke="#334155"
          strokeWidth="0.8"
        />
        {/* Crisp top specular highlight */}
        <line
          x1="10"
          y1="9.8"
          x2="34"
          y2="9.8"
          stroke="#F8FAFC"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>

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
