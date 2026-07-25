"use client"

import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";
import NewsCard from "@/app/(pages)/(home)/components/news-card";
import Section from "@/app/components/section/section";
import SectionHeading from "@/app/components/section/section-heading";
import SectionTitle from "@/app/components/section/section-title";

gsap.registerPlugin(ScrollTrigger);

export default function News() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".news-card-reveal");

      cards.forEach((card, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 100,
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
      id={"news"}
      sectionRef={sectionRef}
      backgroundType={"light-secondary"}
    >
      <SectionHeading>
        {"Field notes"}
      </SectionHeading>
      <SectionTitle color={"dark"}>
        {"Dipsatches from the Summit"}
      </SectionTitle>
      <div className={clsx(
        "grid grid-cols-1 gap-6 mt-12",
        "md:grid-cols-2 lg:grid-cols-3"
      )}>
        <NewsCard />
        <NewsCard />
        <NewsCard />
      </div>
    </Section>
  );
}