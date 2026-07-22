"use client"

import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EventCard from "@/app/(pages)/(home)/components/event-card";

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
    <section
      ref={sectionRef}
      className={"section_wrapper mt-240 overflow-hidden"}
    >
      <div className={"section_lg"}>
        <div className={"flex flex-col gap-6"}>
          <EventCard />
          <EventCard />
          <EventCard />
        </div>
      </div>
    </section>
  );
}