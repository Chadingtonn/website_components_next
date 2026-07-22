import { ReactNode } from "react";
import clsx from "clsx";

type SectionSize = "sm" | "md" | "lg";
type BackgroundType = "light-primary" | "light-secondary" | "dark-primary" | "dark-secondary"

type SectionContextType = {
  size: SectionSize;
  backgroundType: BackgroundType
}

type PropsType = {
  size?: SectionSize;
  backgroundType: BackgroundType;
  children: ReactNode;
}

export default function Section({ children, size, backgroundType }: PropsType) {
  const backgroundStyles = {
    "light-primary": "bg-gradient-to-r from-orange-50 to-white",
    "light-secondary": "bg-secondary-light",
    "dark-primary": "bg-gradient-to-r from-zinc-950 to-orange-950",
    "dark-secondary": "bg-gradient-to-r from-zinc-950 to-zinc-800",
  } satisfies Record<BackgroundType, string>;

  const containerStyles = {
    "sm": "max-w-[800px] bg-red-500",
    "md": "max-w-[1000px] bg-blue-500",
    "lg": "max-w-[1200px] bg-green-500",
  } satisfies Record<SectionSize, string>;

  return (
    <section className={clsx(
      backgroundStyles[backgroundType],
      "py-[90px] w-screen"
    )}>
      <div className={clsx(
        containerStyles[size ?? "lg"],
        "px-[15px] mx-auto md:px-[30px]",
      )}>
        {children}
      </div>
    </section>
  );
}