import { useEffect, useRef, useState } from "react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { MenuPreview } from "./sections/MenuPreview";
import { Hostesses } from "./sections/Hostesses";
import { Reservation } from "./sections/Reservation";
import { StatusLookup } from "./sections/StatusLookup";

export default function LandingPage() {
  return (
    <PublicLayout>
      <Hero />
      <Reveal><About /></Reveal>
      <Reveal><MenuPreview /></Reveal>
      <Reveal><Hostesses /></Reveal>
      <Reveal><Reservation /></Reveal>
      <Reveal><StatusLookup /></Reveal>
    </PublicLayout>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
