export function PaperIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5L9 1Z" />
      <path d="M9 1v4h4" />
    </svg>
  );
}

export function TrophyIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 14h6" />
      <path d="M8 10v4" />
      <path d="M4 2h8v4a4 4 0 0 1-8 0V2Z" />
      <path d="M4 4H2.5a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2H4" />
      <path d="M12 4h1.5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H12" />
    </svg>
  );
}

export function RocketIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 13.5s-3-2.5-4-5C3 5.5 5 2 8 1c3 1 5 4.5 4 7.5-1 2.5-4 5-4 5Z" />
      <circle cx="8" cy="6.5" r="1.5" />
      <path d="M5 11l-2 2.5" />
      <path d="M11 11l2 2.5" />
    </svg>
  );
}

export function StarIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 1l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 11.8 3.8 14l.8-4.7L1.2 6l4.7-.7L8 1Z" />
    </svg>
  );
}

export function GradCapIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6l7-3.5L15 6 8 9.5 1 6Z" />
      <path d="M4 7.5v4c0 1 1.8 2 4 2s4-1 4-2v-4" />
      <path d="M15 6v5" />
    </svg>
  );
}

export function BriefcaseIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1.5" y="5" width="13" height="9" rx="1" />
      <path d="M5.5 5V3.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V5" />
      <path d="M1.5 9h13" />
    </svg>
  );
}

export function LabIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 1.5h4" />
      <path d="M6.5 1.5V6L2 13.5a1 1 0 0 0 .87 1.5h10.26a1 1 0 0 0 .87-1.5L9.5 6V1.5" />
      <path d="M4 10.5h8" />
    </svg>
  );
}

export const iconMap = {
  paper: PaperIcon,
  trophy: TrophyIcon,
  rocket: RocketIcon,
  star: StarIcon,
  gradcap: GradCapIcon,
  briefcase: BriefcaseIcon,
  lab: LabIcon,
};
