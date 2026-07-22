import { ReactNode } from "react";

type PropsType = {
  children: ReactNode,
  className?: string
};

export default function CardContent({ children, className }: PropsType) {
  return (
    <div className={`p-[24px] flex-1  ${className}`}>
      {children}
    </div>
  );
}