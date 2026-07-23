import { ReactNode } from "react";
import clsx from "clsx";

type PropsType = {
  size?: "sm" | "md" | "lg",
  children: ReactNode
};

export default function SectionHeading({ size, children }: PropsType) {
  const sizeStyles = {
    "sm": "text-[12px]",
    "md": "text-[14px]",
    "lg": "text-[14px]",
  }

  return (
    <p className={clsx("text-primary uppercase", sizeStyles[size ?? "lg"])}>
      {children}
    </p>
  );
}