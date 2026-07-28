"use client"

import { ReactNode, useState } from "react";

import ShieldIcon from "@/app/icons/shield-icon";
import MessageIcon from "@/app/icons/message-icon";
import DocumentIcon from "@/app/icons/document-icon";
import BuildingIcon from "@/app/icons/building-icon";
import Section from "@/app/components/section/section";
import ProductsNavigation from "@/app/(pages)/(home)/components/products-navigation";
import ProductsSlider from "@/app/(pages)/(home)/components/products-slider";

type ProductType = {
  label: string,
  icon: ReactNode,
  heading: string,
  description: string,
  ctaLabel: string
}

const products: ProductType[] = [
  {
    label: "Audit Defense",
    icon: <ShieldIcon className={"w-4 h-4"} />,
    heading: "Navigate vendor audits with confidence",
    description: "When vendors come knocking, we clear the path. We negotiate, analyze, and shield your organization from aggressive compliance claims — turning high-pressure audits into manageable processes.",
    ctaLabel: "Explore Audit Defense",
  },
  {
    label: "Licensing Training",
    icon: <MessageIcon className={"w-4 h-4"} />,
    heading: "Turn licensing complexity into team confidence",
    description: "Equip your procurement and IT teams with the knowledge to read contracts correctly the first time. Hands-on sessions built around real vendor scenarios, not theory.",
    ctaLabel: "Explore Licensing Training",
  },
  {
    label: "Licensing Intelligence",
    icon: <DocumentIcon className={"w-4 h-4"} />,
    heading: "See every entitlement before it becomes a risk",
    description: "Centralize your licensing data and get a clear, continuously updated picture of what you own, what you use, and where the gaps are hiding.",
    ctaLabel: "Explore Licensing Intelligence",
  },
  {
    label: "Compliance Review",
    icon: <BuildingIcon className={"w-4 h-4"} />,
    heading: "Know where you stand before anyone else asks",
    description: "A structured, independent look at your license position — so you walk into any audit, renewal, or negotiation already knowing the answer.",
    ctaLabel: "Explore Compliance Review",
  },
  {
    label: "Policy Advisory",
    icon: <BuildingIcon className={"w-4 h-4"} />,
    heading: "Build policies vendors can't argue with",
    description: "We help you design internal licensing policy that holds up under scrutiny, keeps procurement consistent, and closes the loopholes vendors look for.",
    ctaLabel: "Explore Policy Advisory",
  },
];

export default function Products() {
  const [ activeIndex, setActiveIndex ] = useState(0)

  return (
    <Section
      id={"products"}
      backgroundType={"dark-primary"}
    >
      <ProductsNavigation
        navigation={{items: products.map(product => product.label)}}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
      <ProductsSlider
        items={products}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </Section>
  )
}
