import clsx from "clsx";
import Card from "@/app/components/card/card";
import CardImage from "@/app/components/card/card-image";
import CardContent from "@/app/components/card/card-content";
import CardHeading from "@/app/components/card/card-heading";
import CardTitle from "@/app/components/card/card-title";
import CardDescription from "@/app/components/card/card-description";
import CardAction from "@/app/components/card/card-action";

export default function EventCard() {
  return (
    <div className={"event-card-reveal"}>
      <Card>
        <CardImage className="relative hidden w-[300px] shrink-0 bg-zinc-400 md:block overflow-hidden">
          <img
            src="/mountains.jpg"
            alt="Mountains"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </CardImage>
        <CardContent className={"flex flex-1 flex-col gap-3"}>
          <CardHeading>May 15, 2026 | Training</CardHeading>
          <CardTitle animate={true}>How to Effectively Renew a Software Contract</CardTitle>
          <CardDescription>
            Training based on years of Response experience supporting clients in the software contract renewal process,
            showcasing the best methodology for preparing for expert renewal.
          </CardDescription>
        </CardContent>
        <CardAction className={clsx(
          "flex justify-end px-[24px] pb-[24px]",
          "md:items-center md:pl-0 md:pr-[24px] md:pb-0"
        )}>
          <img
            src={"/arrow.svg"}
            alt={"Event Card Arrow"}
            width={24}
            height={24}
          />
        </CardAction>
      </Card>
    </div>
  );
}