import { ReactNode, RefObject } from "react";
import clsx from "clsx";

type SectionSize = "sm" | "md" | "lg";
type BackgroundType = "light-primary" | "light-secondary" | "dark-primary"

type PropsType = {
  id: string,
  size?: SectionSize,
  layout?: "default" | "centered",
  backgroundType: BackgroundType,
  sectionRef?: RefObject<HTMLElement | null>;
  children: ReactNode
}

export default function Section({ id, size, layout, backgroundType, sectionRef, children }: PropsType) {
  const backgroundStyles = {
    "light-primary": "bg-bg-primary-light",
    "light-secondary": "bg-bg-secondary-light",
    "dark-primary": "bg-bg-primary-dark",
  } satisfies Record<BackgroundType, string>;

  const containerStyles = {
    "sm": "max-w-[800px]",
    "md": "max-w-[1000px]",
    "lg": "max-w-[1200px]",
  } satisfies Record<SectionSize, string>;

  return (
    <section
      id={id}
      ref={sectionRef}
      className={clsx(
        backgroundStyles[backgroundType],
        "py-[90px] w-screen"
      )}
    >
      <div className={clsx(
          containerStyles[size ?? "lg"],
          layout === "centered" && "items-center",
          "flex flex-col px-[15px] mx-auto md:px-[30px]",
      )}>
        {children}
      </div>
    </section>
  );
}