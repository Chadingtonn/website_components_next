"use client"

import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EventCard from "@/app/(pages)/(home)/components/event-card";
import Section from "@/app/components/section/section";
import SectionHeading from "@/app/components/section/section-heading";
import SectionTitle from "@/app/components/section/section-title";

gsap.registerPlugin(ScrollTrigger);

export default function Events() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".event-card-reveal");

      cards.forEach((card, index) => {
        gsap.from(card, {
          opacity: 0,
          x: index % 2 === 0 ? -50 : 50,
          y: 20,
          duration: 0.6,
          ease: "power2.out",
          delay: index * 0.12,
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=60",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <Section
      id={"events"}
      sectionRef={sectionRef}
      backgroundType={"light-primary"}
    >
      <SectionHeading>
        {"Upcoming"}
      </SectionHeading>
      <SectionTitle color={"dark"}>
        {"Events from the Licensing Range"}
      </SectionTitle>
      <div className={"flex flex-col gap-6 mt-12"}>
        <EventCard />
        <EventCard />
        <EventCard />
      </div>
    </Section>
  );
}