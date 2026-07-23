import { ReactNode } from "react";
import clsx from "clsx";

type PropsType = {
  size?: "sm" | "md" | "lg",
  color: "light" | "dark",
  layout?: "default" | "centered",
  children: ReactNode
};

export default function SectionDescription({ size, color, layout, children }: PropsType) {
  const colorStyles = {
    "light": "text-text-light-default",
    "dark": "text-text-dark-accent",
  }

  const sizeStyles = {
    "sm": "text-[14px] md:text-[16px]",
    "md": "text-[16px] md:text-[18px]",
    "lg": "text-[16px] md:text-[18px]",
  }

  return (
    <p className={clsx("mt-6", layout === "centered" && "text-center", colorStyles[color], sizeStyles[size ?? "lg"])}>
      {children}
    </p>
  );
}