"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, FileText } from "lucide-react";

import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/site";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const dark = !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md shadow-[0_1px_0_rgba(15,32,51,0.04)]"
          : "border-b border-transparent bg-background/0"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo tone={dark ? "light" : "navy"} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                dark
                  ? isActive(item.href)
                    ? "text-white"
                    : "text-white/65 hover:text-white"
                  : isActive(item.href)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-navy"
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span
                  className={cn(
                    "absolute inset-x-3.5 -bottom-px h-0.5 rounded-full",
                    dark ? "bg-white" : "bg-primary"
                  )}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Get a Quote — desktop */}
          <Button asChild variant="outline" size="sm" className={cn(
            "hidden lg:inline-flex",
            dark && "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
          )}>
            <Link href="/quote">
              <FileText />
              Get a Quote
            </Link>
          </Button>

          {/* Phone — desktop */}
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={`tel:${site.phone}`}>
              <Phone />
              {site.phoneDisplay}
            </a>
          </Button>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  "lg:hidden",
                  dark &&
                    "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
                )}
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="p-6">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="mb-2">
                <Logo />
              </div>
              <nav className="mt-4 flex flex-col" aria-label="Mobile">
                {nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "border-b border-border py-3.5 font-display text-lg font-medium transition-colors",
                        isActive(item.href)
                          ? "text-primary"
                          : "text-navy hover:text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild size="lg">
                  <a href={`tel:${site.phone}`}>
                    <Phone />
                    {site.phoneDisplay}
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/quote">
                    <FileText />
                    Get a Quote
                  </Link>
                </Button>
                <p className="label-mono text-center text-muted-foreground">
                  Est. {site.established}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
