import { ReactNode } from "react";

type PropsType = {
  children: ReactNode,
  lineClamp?: number
};

export default function CardDescription({ children, lineClamp }: PropsType) {
  return (
    <p className={`text-card-description text-text-dark-accent line-clamp-${lineClamp ?? 2}`}>{children}</p>
  );
}