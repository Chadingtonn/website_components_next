import Events from "@/app/(pages)/(home)/components/events";
import News from "@/app/(pages)/(home)/components/news";
import Section from "@/app/components/section/section";
import SectionHeading from "@/app/components/section/section-heading";

export default function Home() {
  return (
    <main className={"h-full w-full"}>
      <Events />
      <News />
      <Section backgroundType={"light-secondary"} size={"lg"}>
        <SectionHeading />
      </Section>
    </main>
  );
}