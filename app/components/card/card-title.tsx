import clsx from "clsx";
import { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
  animate?: boolean;
};

export default function CardTitle({ children, animate }: PropsType) {
  return (
    <h2 className={clsx("text-card-title text-text-dark-default",
      animate && "group-hover:text-primary transition-colors duration-500")
    }>
      {children}
    </h2>
  );
}