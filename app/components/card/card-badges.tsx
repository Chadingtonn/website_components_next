import { ReactNode } from "react";

type PropsType = {
  children: ReactNode
};

export default function CardBadges({ children }: PropsType) {
  return (
    <div className={"flex gap-3 items-center"}>
      {children}
    </div>
  );
}