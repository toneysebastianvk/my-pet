interface PawIconProps {
  size?: number;
  className?: string;
}

export default function PawIcon({ size = 24, className }: PawIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="7" cy="8" r="2.2" />
      <circle cx="12" cy="5.5" r="2.2" />
      <circle cx="17" cy="8" r="2.2" />
      <path d="M12 10.5c-3 0-6 2.3-6 5.2 0 1.8 1.6 3.3 3.6 3.3.9 0 1.5-.4 2.4-.4s1.5.4 2.4.4c2 0 3.6-1.5 3.6-3.3 0-2.9-3-5.2-6-5.2z" />
    </svg>
  );
}
