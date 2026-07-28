import Events from "@/app/(pages)/(home)/components/events";
import News from "@/app/(pages)/(home)/components/news";
import Button from "@/app/components/button/button";
import IconButton from "@/app/components/button/icon-button";
import ArrowIcon from "@/app/icons/arrow-icon";
import Products from "@/app/(pages)/(home)/components/products";

export default function Home() {
  return (
    <main className={"h-full w-full"}>
      <Products />
      <Events />
      <News />
      <Button
        variant={"contained"}
        color={"primary"}
        transition={"lighten"}
      >
        {"Zarejestruj się"}
      </Button>
      <Button
        variant={"outlined"}
        theme={"light"}
      >
        {"Zarejestruj się"}
      </Button>
      <IconButton
        layout={"right"}
        variant={"contained"}
        icon={<ArrowIcon className={"text-text-white w-[18px] h-[18px]"} />}
      >
        Zarejestruj się
      </IconButton>
    </main>
  );
}