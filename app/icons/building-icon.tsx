type BuildingIconProps = {
  className?: string;
};

export default function BuildingIcon({ className }: BuildingIconProps) {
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
      <path d="M6 22V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v18" />
      <path d="M14 22V9a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v13" />
      <path d="M9 7h1M9 11h1M9 15h1M9 19h1" />
      <path d="M17 12h1M17 16h1" />
      <path d="M3 22h18" />
    </svg>
  );
}
