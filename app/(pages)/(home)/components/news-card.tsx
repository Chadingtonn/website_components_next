import Card from "@/app/components/card/card";
import CardImage from "@/app/components/card/card-image";
import CardContent from "@/app/components/card/card-content";
import CardHeading from "@/app/components/card/card-heading";
import CardTitle from "@/app/components/card/card-title";
import CardDescription from "@/app/components/card/card-description";
import CardAction from "@/app/components/card/card-action";
import CardBadges from "@/app/components/card/card-badges";
import CardBadge from "@/app/components/card/card-badge";

export default function NewsCard() {
  return (
    <div className={"news-card-reveal"}>
      <Card direction={"col"}>
        <CardImage className={"w-full h-[280px] shrink-0 bg-zinc-400 overflow-hidden"}>
          <img
            src={"/mountains.jpg"}
            alt={"Mountains"}
            className={"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"} />
        </CardImage>
        <CardContent className={"flex flex-col gap-3"}>
          <CardBadges>
            <CardBadge type={"accent"}>
              Microsoft
            </CardBadge>
            <CardHeading>Mar 28, 2026</CardHeading>
          </CardBadges>
          <CardTitle animate={true}>Navigating the Microsoft 365 Licensing Ridge: 2026 Changes Explained</CardTitle>
          <CardDescription lineClamp={3}>
            New routes, new pitfalls. Here's your map to the latest M365 licensing shifts and what they mean for your
            climb to compliance.
          </CardDescription>
        </CardContent>
        <CardAction className={"flex justify-end px-[24px] pb-[24px]"}>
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