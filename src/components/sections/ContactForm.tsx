"use client";

import { LoaderCircle } from "lucide-react";
import { useActionState, useEffect, useRef } from "react";
import { sendMessage } from "@/app/actions/contact";
import { buttonClass } from "@/components/ui/Button";
import { topics, type ContactField, type ContactState } from "@/lib/contact";

const control =
  "w-full rounded-[3px] border border-white/45 bg-khata-deep px-4 py-3 text-white placeholder:text-white/65 hover:border-white/75 focus:border-white focus:outline-2 focus:outline-offset-2 focus:outline-white aria-invalid:border-2 aria-invalid:border-white";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const startedAt = useRef(0);
  const elapsed = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (state.status === "sent") success.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <p ref={success} tabIndex={-1} role="status" className="title self-center text-3xl focus:outline-none">
        {state.message}
      </p>
    );
  }

  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    required: true,
    defaultValue: state.values?.[name],
    "aria-invalid": Boolean(state.errors?.[name]),
    "aria-describedby": state.errors?.[name] ? `contact-${name}-error` : undefined,
  });

  const error = (name: ContactField) =>
    state.errors?.[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 font-medium">
        {state.errors[name]}
      </p>
    );

  return (
    <form
      ref={form}
      action={action}
      noValidate
      onSubmit={() => {
        if (elapsed.current) elapsed.current.value = String(Date.now() - startedAt.current);
      }}
      className="grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block">Name</label>
          <input {...field("name")} autoComplete="name" className={control} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block">Email</label>
          <input {...field("email")} type="email" autoComplete="email" className={control} />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-topic" className="mb-1.5 block">What is it about?</label>
        <select {...field("topic")} key={state.values?.topic} defaultValue={state.values?.topic ?? topics[0]} className={control}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {error("topic")}
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block">Message</label>
        <textarea
          {...field("message")}
          rows={6}
          placeholder="What are you building, and where do you need help?"
          className={`${control} resize-y`}
        />
        {error("message")}
      </div>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={elapsed} type="hidden" name="elapsed" defaultValue="" />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={pending} className={`${buttonClass("onRed")} disabled:opacity-70`}>
          {pending && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
          {pending ? "Sending" : "Send message"}
        </button>
        <p role="status" className="max-w-sm">
          {state.status !== "idle" && !pending ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
