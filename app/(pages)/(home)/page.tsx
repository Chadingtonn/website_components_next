import Events from "@/app/(pages)/(home)/components/events";
import News from "@/app/(pages)/(home)/components/news";

export default function Home() {
  return (
    <main className={"h-full w-full"}>
      <Events />
      <News />
    </main>
  );
}