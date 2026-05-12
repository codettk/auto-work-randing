"use client";

import { useState } from "react";
import HeroSplit from "./HeroSplit";
import HeroCentered from "./HeroCentered";
import HeroFullBleed from "./HeroFullBleed";

type HeroLayout = "split" | "centered" | "fullbleed";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: "smooth" });
}

export default function Hero() {
  const [layout] = useState<HeroLayout>("split");

  const onPrimary = () => scrollTo("contact");
  const onSecondary = () => scrollTo("cases");

  if (layout === "centered") return <HeroCentered onPrimary={onPrimary} onSecondary={onSecondary} />;
  if (layout === "fullbleed") return <HeroFullBleed onPrimary={onPrimary} onSecondary={onSecondary} />;
  return <HeroSplit onPrimary={onPrimary} onSecondary={onSecondary} />;
}
