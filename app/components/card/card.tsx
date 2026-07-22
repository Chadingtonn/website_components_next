import clsx from "clsx";
import { ReactNode } from "react";

type PropsType = {
  direction?: "col" | "row",
  children: ReactNode
}

export default function Card({ direction, children }: PropsType) {
  return (
    <div
      className={clsx("group overflow-hidden rounded-md border border-border bg-white shadow-card cursor-pointer",
        direction === "col" ? "flex flex-col" : "flex flex-col md:flex-row"
      )}
    >
      {children}
    </div>
  );
}