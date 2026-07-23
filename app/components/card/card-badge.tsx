import clsx from "clsx";
import { ReactNode } from "react";

type PropsType = {
  type?: "default" | "accent",
  children: ReactNode
};

export default function CardBadge({ type, children }: PropsType) {
  return (
    <div
      className={clsx("rounded-[12px] px-[8px] py-[4px]", type === "accent"
          ? "bg-primary/10 text-primary"
          : "bg-bg-dark-default/10 text-text-dark-default"
      )}
    >
      <p className="text-[12px]">{children}</p>
    </div>
  );
}
