"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, LoaderCircle, Send, ChevronDown, AlertCircle } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { services, type ServiceId } from "@/lib/data/services";
import { formCopy as copy } from "@/lib/data/copy";
import { SELECT_SERVICE_EVENT } from "@/lib/events";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const initial: ContactState = { status: "idle", message: "" };

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // Preselect a service when a "Discuss a … Project" button is used elsewhere on the page
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<ServiceId>).detail;
      const match = services.find((s) => s.id === id);
      if (match) setService(match.title);
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (state.status === "fallback" && state.mailto) window.location.href = state.mailto;
    if (state.status === "success") {
      formRef.current?.reset();
      setService(defaultService);
      setBudget("");
      setTimeline("");
    }
  }, [state, defaultService]);

  const err = state.errors ?? {};

  // Submitting through a transition (instead of the form action prop) keeps what
  // the visitor typed when validation fails.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="form-status">
      <Field label={copy.name.label} htmlFor="name" error={err.name}>
        <input id="name" name="name" autoComplete="name" required className="field" placeholder={copy.name.placeholder} aria-invalid={!!err.name}
            aria-describedby={err.name ? "name-error" : undefined} />
      </Field>
      <Field label={copy.email.label} htmlFor="email" error={err.email} hint={copy.email.hint}>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" placeholder={copy.email.placeholder} aria-invalid={!!err.email}
            aria-describedby={err.email ? "email-error" : "email-hint"} />
      </Field>
      <Field label={copy.company.label} optional htmlFor="company">
        <input id="company" name="company" autoComplete="organization" className="field" placeholder={copy.company.placeholder} />
      </Field>
      <Field label={copy.service.label} htmlFor="service" error={err.service}>
        <SelectWrap>
          <select
            id="service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={cn("field pr-10", !service && "text-dim")}
            aria-invalid={!!err.service}
            aria-describedby={err.service ? "service-error" : undefined}
          >
            <option value="" disabled>
              {copy.service.placeholder}
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value={copy.service.other}>{copy.service.other}</option>
          </select>
        </SelectWrap>
      </Field>
      <Field label={copy.budget.label} optional htmlFor="budget" hint={copy.budget.hint}>
        <SelectWrap>
          <select
            id="budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={cn("field pr-10", !budget && "text-dim")}
            aria-describedby="budget-hint"
          >
            <option value="">{copy.budget.placeholder}</option>
            {siteConfig.budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </SelectWrap>
      </Field>
      <Field label={copy.timeline.label} optional htmlFor="timeline">
        <SelectWrap>
          <select
            id="timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={cn("field pr-10", !timeline && "text-dim")}
          >
            <option value="">{copy.timeline.placeholder}</option>
            {copy.timeline.options.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </SelectWrap>
      </Field>
      <Field label={copy.details.label} htmlFor="details" error={err.details} className="sm:col-span-2">
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          className="field resize-y"
          placeholder={copy.details.placeholder}
          aria-invalid={!!err.details}
            aria-describedby={err.details ? "details-error" : undefined}
        />
      </Field>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[16px] font-semibold leading-6 text-white shadow-cta transition-colors hover:bg-primary-hover disabled:opacity-70 sm:w-[290px]"
        >
          {pending ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
          {pending ? copy.sending : copy.submit}
        </button>
        <p className="text-[13px] leading-5 text-secondary">
          {copy.privacyNote}{" "}
          <Link href="/privacy-policy" className="font-semibold underline-offset-4 hover:text-primary hover:underline">
            Privacy Policy
          </Link>
        </p>
      </div>

      <div id="form-status" aria-live="polite" className="sm:col-span-2">
        <AnimatePresence mode="wait">
          {state.status !== "idle" && state.message && (
            <motion.p
              key={state.status + state.message}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                "flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm",
                state.status === "error"
                  ? "border-error/30 bg-red-50 text-red-700"
                  : "border-emerald-500/30 bg-emerald-50 text-emerald-700",
              )}
            >
              {state.status === "error" ? (
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
              ) : (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
              )}
              {state.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  optional,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 flex items-baseline gap-2 text-[14px] font-semibold leading-5 text-on-surface">
        {label}
        {optional && <span className="text-[12px] font-normal leading-4 text-secondary">{copy.optional}</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm text-error" id={`${htmlFor}-error`}>
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[13px] leading-5 text-secondary" id={`${htmlFor}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function SelectWrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-dim" />
    </div>
  );
}
