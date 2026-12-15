"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLandingCta } from "@/components/landing/LandingCtaContext";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const anchors = [
  { href: "#platform", label: "Platform" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#how-it-works", label: "How it works" },
];

export function StickyHeader() {
  const { openSchedule } = useLandingCta();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > lastY && y > 120);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-expo",
        hidden ? "-translate-y-full" : "translate-y-0",
        scrolled ? "border-b border-border bg-bg/85 backdrop-blur-md" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-6">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-brand">
          Beyond
        </Link>
        <nav className="ml-6 hidden items-center gap-5 md:flex">
          {anchors.map((a) => (
            <a key={a.href} href={a.href} className="text-sm text-muted transition hover:text-text">
              {a.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <ThemeSwitch />
          <Link href="/demo" className="hidden sm:inline-flex">
            <Button size="sm" variant="ghost">
              Enter live demo
            </Button>
          </Link>
          <Button size="sm" onClick={openSchedule}>
            Schedule demo
          </Button>
        </div>
      </div>
    </header>
  );
}
