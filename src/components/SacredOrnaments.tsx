import { cn } from '@/lib/utils';

interface OrnamentProps {
  className?: string;
}

/**
 * Fine-line Christian cross emblem with subtle four-way radiance.
 */
export function SacredCrossEmblem({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn('h-6 w-6', className)}
    >
      <circle
        cx="24"
        cy="20"
        r="11"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M24 6V42M14 20H34"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17.5 13.5L15 11M30.5 13.5L33 11M17.5 26.5L15 29M30.5 26.5L33 29"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

/**
 * Twelve-petal cathedral rose window filigree backdrop.
 */
export function RoseWindowBackdrop({ className }: OrnamentProps) {
  const angles = Array.from({ length: 12 }, (_, idx) => idx * 30);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <circle cx="200" cy="200" r="186" stroke="currentColor" strokeWidth="1" strokeOpacity="0.22" />
      <circle cx="200" cy="200" r="174" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.16" strokeDasharray="4 5" />
      <circle cx="200" cy="200" r="126" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
      <circle cx="200" cy="200" r="64" stroke="currentColor" strokeWidth="1" strokeOpacity="0.24" />
      <circle cx="200" cy="200" r="22" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.3" />

      {angles.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <line
            x1="200"
            y1="22"
            x2="200"
            y2="174"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.2"
          />
          <path
            d="M200 64 C216 92 216 122 200 174 C184 122 184 92 200 64 Z"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.22"
          />
          <circle
            cx="200"
            cy="152"
            r="8"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.22"
          />
        </g>
      ))}

      <path
        d="M200 172V228M172 200H228"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.34"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Liturgical horizontal divider anchored by a centered miniature cross.
 */
export function GothicArchDivider({ className }: OrnamentProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('flex items-center justify-center gap-3 text-gold/80', className)}
    >
      <span className="h-px flex-1 max-w-28 bg-gradient-to-r from-transparent via-gold/45 to-gold/80" />
      <svg viewBox="0 0 36 24" fill="none" className="h-5 w-8 text-current">
        <path
          d="M18 3V21M12 10H24"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="7" cy="12" r="1.5" fill="currentColor" fillOpacity="0.7" />
        <circle cx="29" cy="12" r="1.5" fill="currentColor" fillOpacity="0.7" />
      </svg>
      <span className="h-px flex-1 max-w-28 bg-gradient-to-l from-transparent via-gold/45 to-gold/80" />
    </div>
  );
}

/**
 * Corner flourishes inspired by illuminated manuscript borders.
 */
export function ManuscriptCorners({ className }: OrnamentProps) {
  const cornerPath = 'M2 16V4C2 2.9 2.9 2 4 2H16';
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-3 text-gold/60', className)}
    >
      <svg viewBox="0 0 20 20" fill="none" className="absolute top-0 left-0 h-5 w-5">
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
        <rect x="4" y="4" width="2.2" height="2.2" transform="rotate(45 5.1 5.1)" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 20 20" fill="none" className="absolute top-0 right-0 h-5 w-5 rotate-90">
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
        <rect x="4" y="4" width="2.2" height="2.2" transform="rotate(45 5.1 5.1)" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 20 20" fill="none" className="absolute bottom-0 right-0 h-5 w-5 rotate-180">
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
        <rect x="4" y="4" width="2.2" height="2.2" transform="rotate(45 5.1 5.1)" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 20 20" fill="none" className="absolute bottom-0 left-0 h-5 w-5 -rotate-90">
        <path d={cornerPath} stroke="currentColor" strokeWidth="1.25" />
        <rect x="4" y="4" width="2.2" height="2.2" transform="rotate(45 5.1 5.1)" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * Minimalist early-Christian Ichthys fish symbol for footer colophon.
 */
export function IchthysMark({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 48 22"
      fill="none"
      aria-hidden="true"
      className={cn('h-4 w-9', className)}
    >
      <path
        d="M3 11C10 3.5 23 3 34 11C23 19 10 18.5 3 11ZM34 11L44 5M34 11L44 17"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
