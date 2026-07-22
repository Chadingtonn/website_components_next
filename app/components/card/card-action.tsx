import { ReactNode } from "react";

type PropsType = {
  children: ReactNode,
  className?: string
};

export default function CardAction({ children, className }: PropsType) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
