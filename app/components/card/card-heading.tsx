import { ReactNode } from "react";

type PropsType = {
  children: ReactNode
};

export default function CardHeading({ children }: PropsType) {
  return (
    <p className={"text-card-heading text-text-dark-accent"}>{children}</p>
  );
}