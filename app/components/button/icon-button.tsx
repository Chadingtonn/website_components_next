import { JSX, ReactNode } from "react";
import clsx from "clsx";
import Image from "next/image";

type PropsType = {
  variant: "outlined" | "contained",
  layout: "left" | "right"
  theme?: "light" | "dark",
  transition?: "darken" | "lighten",
  color?: string,
  icon: JSX.Element,
  disabled?: boolean,
  children: ReactNode
}

export default function IconButton({ variant, layout, theme, transition, color, icon, disabled, children} : PropsType) {
  return (
    <button className={clsx(
      `rounded-md px-4 py-2 min-w-[140px] w-fit text-[14px] font-semibold transition-all duration-300 ease-in-out flex-center gap-2`,

      layout === "left" ? "flex-row-reverse" : "flex-row",

      transition === "darken" ? "hover:brightness-90" : "hover:brightness-110",

      !disabled && theme === "light"
        ? "text-text-dark-default"
        : "text-text-white",

      variant === "outlined" &&
      "border border-border hover:bg-black/6 hover:border-border-hover",

      variant === "contained" && !disabled && (
        !color || color === "primary" ? "border border-transparent bg-primary" : `border border-transparent bg-${color}`
      ),

      disabled
        ? "cursor-default bg-black/60 text-text-light-default"
        : "cursor-pointer",
    )}>
      <p>
        {children}
      </p>
      {icon}
    </button>
  );
}