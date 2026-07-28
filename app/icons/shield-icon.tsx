type ShieldIconProps = {
  className?: string;
};

export default function ShieldIcon({ className }: ShieldIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 21s7-3.5 7-9.5V6l-7-3-7 3v5.5C5 17.5 12 21 12 21Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
