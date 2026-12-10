"use client";

import { ChevronDown } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";

export function HeroProductsLink() {
  return (
    <GlassButton asChild size="lg" pull={false} icon={<ChevronDown aria-hidden="true" />}>
      <a href="#products">Explore Products</a>
    </GlassButton>
  );
}
