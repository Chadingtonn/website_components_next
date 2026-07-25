import { ReactNode } from "react";
import clsx from "clsx";

type PropsType = {
  variant: "outlined" | "contained",
  theme?: "light" | "dark",
  transition?: "darken" | "lighten",
  color?: string,
  disabled?: boolean,
  children: ReactNode
}

export default function Button({ variant, theme, transition, color, disabled, children} : PropsType) {
  return (
    <button className={clsx(
      `rounded-md px-4 py-2 min-w-[140px] w-fit text-[14px] font-semibold transition-all duration-300 ease-in-out`,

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
      {children}
    </button>
  );
}