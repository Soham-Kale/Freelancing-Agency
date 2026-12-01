"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { services, type Service } from "@/lib/data/services";
import { SHOW_SERVICE_EVENT, selectService } from "@/lib/events";
import { cn } from "@/lib/utils";

export function Services() {
  const [activeId, setActiveId] = useState<Service["id"]>(services[0].id);
  const [mobileOpen, setMobileOpen] = useState<Service["id"] | null>(services[0].id);
  const active = services.find((s) => s.id === activeId) ?? services[0];

  useEffect(() => {
    const onShow = (e: Event) => {
      const id = (e as CustomEvent<Service["id"]>).detail;
      setActiveId(id);
      setMobileOpen(id);
    };
    window.addEventListener(SHOW_SERVICE_EVENT, onShow);
    return () => window.removeEventListener(SHOW_SERVICE_EVENT, onShow);
  }, []);

  return (
    <section id="services" aria-labelledby="services-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          title={["Everything Your Business", <span key="h">Needs to <span className="text-gradient">Grow Online.</span></span>]}
          intro="From creative ideas to digital execution, we bring all the skills your business needs under one roof."
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Service list (accordion on mobile, selector on desktop) */}
          <ul className="border-t border-line">
            {services.map((s) => {
              const isActive = s.id === activeId;
              const isOpen = mobileOpen === s.id;
              const Icon = s.icon;
              return (
                <li key={s.id} className="border-b border-line">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(s.id)}
                    onFocus={() => setActiveId(s.id)}
                    onClick={() => {
                      setActiveId(s.id);
                      setMobileOpen(isOpen ? null : s.id);
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${s.id}`}
                    className="group relative flex w-full items-center gap-5 py-6 text-left lg:py-7"
                  >
                    <span
                      className={cn(
                        "w-7 text-sm tabular-nums transition-colors duration-300",
                        isActive ? "text-fg" : "text-dim",
                      )}
                    >
                      {s.number}
                    </span>
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-xl border transition-all duration-500"
                      style={{
                        color: isActive ? s.accent : "var(--color-muted)",
                        borderColor: isActive ? `${s.accent}66` : "var(--color-line-strong)",
                        background: isActive ? `${s.accent}14` : "transparent",
                      }}
                    >
                      <Icon className={cn("size-5 transition-transform duration-500", isActive && "scale-110 -rotate-6")} />
                    </span>
                    <span
                      className={cn(
                        "flex-1 font-display text-xl font-medium tracking-[-0.02em] transition-colors duration-300 sm:text-2xl",
                        isActive ? "text-fg" : "text-muted group-hover:text-fg",
                      )}
                    >
                      {s.title}
                    </span>
                    <ChevronDown
                      className={cn("size-5 text-dim transition-transform duration-300 lg:hidden", isOpen && "rotate-180")}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="service-indicator"
                        className="absolute -bottom-px left-0 hidden h-px w-full lg:block"
                        style={{ background: `linear-gradient(90deg, ${s.accent}, transparent)` }}
                        transition={{ type: "spring", stiffness: 300, damping: 34 }}
                      />
                    )}
                  </button>

                  {/* Mobile / tablet expanded content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`service-panel-${s.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-8">
                          <ServiceDetail service={s} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Desktop detail pane */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ServiceDetail service={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceDetail({ service }: { service: Service }) {
  return (
    <div>
      <ServiceVisual service={service} />
      <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-muted">{service.summary}</p>
      <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {service.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[0.95rem] text-fg/90">
            <Check className="mt-0.5 size-4 shrink-0" style={{ color: service.accent }} />
            {item}
          </li>
        ))}
      </ul>
      <Link
        href="#contact"
        onClick={() => selectService(service.id)}
        className="mt-7 inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-white/30 hover:bg-white/[0.04]"
      >
        Enquire about {service.title}
      </Link>
    </div>
  );
}
