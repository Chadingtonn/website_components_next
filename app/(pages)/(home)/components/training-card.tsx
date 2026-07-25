import Card from "@/app/components/card/card";
import CardImage from "@/app/components/card/card-image";
import CardContent from "@/app/components/card/card-content";
import CardTitle from "@/app/components/card/card-title";
import CardDescription from "@/app/components/card/card-description";
import CardAction from "@/app/components/card/card-action";
import CardBadges from "@/app/components/card/card-badges";
import CardBadge from "@/app/components/card/card-badge";

export default function TrainingCard() {
  return (
    <Card>
      <CardImage className={"relative hidden md:block w-[291px] shrink-0 bg-zinc-400"}>
        <img src={"/mountains.jpg"} alt={"Mountains"} className={"w-full h-full object-cover"} />
        <div className={"absolute left-2 top-2 flex-center flex-col px-[16px] py-[6px] bg-white rounded-md"}>
          <p className={"text-dark-default text-[20px] font-semibold"}>15</p>
          <p className={"text-dark-accent text-[10px]"}>May</p>
        </div>
      </CardImage>
      <CardContent className={"flex flex-col gap-3"}>
        <CardBadges>
          <CardBadge type={"accent"}>
            Training
          </CardBadge>
          <CardBadge>Online</CardBadge>
        </CardBadges>
        <CardTitle>How to Effectively Renew a Software Contract</CardTitle>
        <CardDescription>
          Training based on years of Response experience supporting clients in the software contract renewal process,
          showcasing the best methodology for preparing for expert renewal.
        </CardDescription>
      </CardContent>
      <CardAction className={"p-[24px] flex flex-col gap-6 justify-center items-center bg-bg-primary-light border-1 border-border"}>
        <div className={"gap-[6px] flex-center flex-col"}>
          <p className={"text-dark-accent text-[12px]"}>
            Price starting from
          </p>
          <p className={"text-dark-default text-[16px]"}>
            <span className={"text-[30px] font-semibold"}>
              490
            </span>
            PLN
          </p>
        </div>
        <button className={"bg-bg-primary-dark rounded-md w-[160px] h-[36px] flex-center gap-2"}>
          <p className={"text-[12px]"}>Register</p>
          <img
            src={"/arrow.svg"}
            alt={"Arrow"}
            width={20}
            height={20}
            className="invert"
          />
        </button>
      </CardAction>
    </Card>
  );
}