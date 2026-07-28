import Button from "@/app/components/button/button";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

export type ProductsSliderItemType = {
  heading: string,
  description: string,
  ctaLabel: string
}

type PropsType = {
  item: ProductsSliderItemType,
  isActive: boolean;
  isPaused: boolean;
  duration: number;
  onEnterComplete: () => void;
}

export default function ProductsSliderItem({ item, isActive, isPaused, duration, onEnterComplete }: PropsType) {
  const slideRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const barTweenRef = useRef<gsap.core.Tween | null>(null);
  const prevActiveRef = useRef(isActive);

  useLayoutEffect(() => {
    if (!slideRef.current) return;

    const wasActive = prevActiveRef.current;
    prevActiveRef.current = isActive;

    if (isActive) {
      if (!wasActive) {
        gsap.fromTo(
          slideRef.current,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            onComplete: onEnterComplete,
          }
        );
      } else {
        gsap.set(slideRef.current, { autoAlpha: 1, y: 0 });
        onEnterComplete();
      }
    } else if (wasActive) {
      gsap.to(slideRef.current, {
        autoAlpha: 0,
        y: -30,
        duration: 0.5,
        ease: "power2.in",
      });
    } else {
      gsap.set(slideRef.current, { autoAlpha: 0, y: 30 });
    }
  }, [isActive, onEnterComplete]);

  useLayoutEffect(() => {
    if (!isActive || !barRef.current) return;

    barTweenRef.current?.kill();
    barTweenRef.current = gsap.fromTo(
      barRef.current,
      { scaleX: 0, transformOrigin: "left center" },
      { scaleX: 1, duration, ease: "none" }
    );

    return () => {
      barTweenRef.current?.kill();
    };
  }, [isActive, duration]);

  useLayoutEffect(() => {
    if (!barTweenRef.current) return;
    if (isPaused) barTweenRef.current.pause();
    else barTweenRef.current.resume();
  }, [isPaused]);

  return (
    <div
      ref={slideRef}
      className={`grid grid-cols-12 gap-6`}
      style={{ display: isActive ? "grid" : "none" }}
    >
      <div className={"col-start-1 col-end-6 flex flex-col gap-4 justify-center"}>
        <h2 className={"text-white text-[36px]"}>{item.heading}</h2>
        <p className={"text-body-light w-[85%]"}>{item.description}</p>
        <div className={"mt-4"}>
          <Button variant="contained">{item.ctaLabel}</Button>
        </div>
      </div>
      <div className={"col-start-8 col-end-13 flex flex-col"}>
        <div className={"w-full h-[360px] bg-blue-50"} />
        <div className={"mt-3 h-[3px] w-full bg-border overflow-hidden rounded-full"}>
          <div
            ref={barRef}
            className={"h-full w-full bg-primary"}
          />
        </div>
      </div>
    </div>
  );
}