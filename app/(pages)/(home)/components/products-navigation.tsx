import ProductsNavigationItem from "@/app/(pages)/(home)/components/products-navigation-item";
import { Dispatch, SetStateAction } from "react";

type NavigationType = {
  items: string[]
}

type PropsType = {
  navigation: NavigationType,
  activeIndex: number,
  setActiveIndex: Dispatch<SetStateAction<number>>;
}

export default function ProductsNavigation({ navigation, activeIndex, setActiveIndex }: PropsType) {
  return (
    <nav className={"p-[10px] rounded-md bg-[#F5F5F50D] mb-12"}>
      <ul className={"flex"}>
        {navigation.items.map((item, index) => (
          <ProductsNavigationItem
            key={index}
            name={item}
            index={index}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        ))}
      </ul>
    </nav>
  );
}