import { ReactNode } from "react";
import clsx from "clsx";

type PropsType = {
  size?: "sm" | "md" | "lg",
  color: "light" | "dark",
  layout?: "default" | "centered",
  link?: {
    href: string,
    name: string
  },
  children: ReactNode
};

export default function SectionTitle({ size, color, layout, link, children }: PropsType) {
  const colorStyles = {
    "light": "text-text-white",
    "dark": "text-text-dark-default",
  }

  const sizeStyles = {
    "sm": "text-[26px] md:text-[30px]",
    "md": "text-[28px] md:text-[36px]",
    "lg": "text-[30px] md:text-[48px]",
  }

  return (
    link ? (
      <div className={"flex justify-between items-end mt-2"}>
        <h2 className={clsx("leading-[100%]", colorStyles[color], sizeStyles[size ?? "lg"])}>
          {children}
        </h2>
        <a
          href={link.href}
          className={"text-primary"}
        >
          {link.name}
        </a>
      </div>
    ): (
      <h2 className={clsx("leading-[100%] mt-2", layout === "centered" && "text-center", colorStyles[color], sizeStyles[size ?? "lg"])}>
        {children}
      </h2>
    )
  );
}