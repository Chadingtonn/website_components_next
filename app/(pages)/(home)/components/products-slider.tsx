import ProductsSliderItem, { ProductsSliderItemType } from "@/app/(pages)/(home)/components/products-slider-item";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

import gsap from "gsap";

type PropsType = {
  items: ProductsSliderItemType[],
  activeIndex: number,
  setActiveIndex: Dispatch<SetStateAction<number>>;
}

export default function ProductsSlider({ items, activeIndex, setActiveIndex }: PropsType) {
  const duration = 10;
  const [isHovering, setIsHovering] = useState(false);
  const [enteredIndex, setEnteredIndex] = useState<number | null>(null);
  const timerRef = useRef<gsap.core.Tween | null>(null);

  const hasEntered = enteredIndex === activeIndex;

  useEffect(() => {
    timerRef.current = gsap.delayedCall(duration, () => {
      setActiveIndex((activeIndex + 1) % items.length);
    });
    return () => {
      timerRef.current?.kill();
      timerRef.current = null;
    };
  }, [activeIndex, items.length, duration, setActiveIndex]);

  useEffect(() => {
    const timer = timerRef.current;
    if (!timer) return;
    if (hasEntered && isHovering) {
      timer.pause();
    } else {
      timer.resume();
    }
  }, [hasEntered, isHovering]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {items.map((item, index) => (
        <ProductsSliderItem
          key={index}
          item={item}
          isActive={index === activeIndex}
          isPaused={hasEntered && isHovering}
          duration={duration}
          onEnterComplete={() => {
            if (index === activeIndex) setEnteredIndex(index);
          }}
        />
      ))}
    </div>
  );
}