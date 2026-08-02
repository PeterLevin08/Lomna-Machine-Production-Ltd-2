"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { WorkItem } from "@/lib/site";
import { Media } from "./media";

export function WorkGallery({ items }: { items: WorkItem[] }) {
  const reduce = useReducedMotion();
  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );
  const [active, setActive] = React.useState("All");
  const [selected, setSelected] = React.useState<WorkItem | null>(null);

  const filtered =
    active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      {/* Filter */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter work by category">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              active === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-navy"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.figure
              key={item.title}
              layout
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-xl border border-border bg-card"
            >
              <button
                onClick={() => setSelected(item)}
                className="block w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`View ${item.title}`}
              >
                <Media
                  src={item.src}
                  alt={item.title}
                  label={item.category.toUpperCase()}
                  className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <figcaption className="flex items-center justify-between gap-3 p-4">
                  <span className="font-display text-sm font-semibold text-navy">
                    {item.title}
                  </span>
                  <span className="label-mono text-[0.58rem] text-muted-foreground">
                    {item.category}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <Dialog.Root
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-3 shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95">
            <Dialog.Title className="sr-only">
              {selected?.title ?? "Work item"}
            </Dialog.Title>
            <Dialog.Description className="sr-only">
              {selected ? `${selected.title} — ${selected.category}` : ""}
            </Dialog.Description>
            {selected && (
              <Media
                src={selected.src}
                alt={selected.title}
                label={selected.category.toUpperCase()}
                sizes="(max-width: 768px) 92vw, 768px"
                className="aspect-[4/3] w-full rounded-lg"
              />
            )}
            <div className="flex items-start justify-between gap-3 px-2 py-3">
              <div>
                <p className="label-mono text-[0.6rem] text-primary">
                  {selected?.category}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-navy">
                  {selected?.title}
                </p>
                {selected?.desc && (
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {selected.desc}
                  </p>
                )}
              </div>
              <Dialog.Close
                className="grid size-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-secondary cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close"
              >
                <X className="size-5" />
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
