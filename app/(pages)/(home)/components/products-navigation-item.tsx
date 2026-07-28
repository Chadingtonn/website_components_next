import { Dispatch, SetStateAction } from "react";

type PropsType = {
  name: string,
  index: number,
  activeIndex: number,
  setActiveIndex: Dispatch<SetStateAction<number>>;
}

export default function ProductsNavigationItem({ name, index, activeIndex, setActiveIndex }: PropsType) {
  const isActive = activeIndex === index;

  return (
    <li
      className={`w-full flex-center text-[14px] px-5 py-3 rounded-md cursor-pointer font-semibold text-center
      text-text-light-default select-none ${isActive && "bg-primary text-white"}`}
      onClick={() => setActiveIndex(index)}
    >
      {name}
    </li>
  );
}