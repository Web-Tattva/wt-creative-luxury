"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { submitForm } from "@/lib/forms";
import {
  briefFormSchema,
  type BriefFormInput,
  type BriefFormValues,
  type UiStrings,
} from "@/lib/schema";
import { cn } from "@/lib/utils";

type ProjectBriefFormProps = {
  briefCopy: UiStrings["brief"];
  formCopy: UiStrings["form"];
  services: { value: string; label: string }[];
  privacy: { label: string; href: string | null };
  endpoint: string;
};

const DEFAULTS: BriefFormInput = {
  services: [],
  budget: "",
  timeline: "",
  brandName: "",
  website: "",
  name: "",
  email: "",
  phone: "",
  summary: "",
  consent: false,
  company: "",
};

export function ProjectBriefForm({
  briefCopy,
  formCopy,
  services,
  privacy,
  endpoint,
}: ProjectBriefFormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [reference, setReference] = useState<string>("");
  const [submittedName, setSubmittedName] = useState<string>("");

  const form = useForm<BriefFormInput, unknown, BriefFormValues>({
    resolver: zodResolver(briefFormSchema),
    defaultValues: {
      ...DEFAULTS,
      budget: briefCopy.budgets[1] ?? briefCopy.budgets[0] ?? "",
      timeline: briefCopy.timelines[0] ?? "",
    },
    mode: "onTouched",
  });

  const { control, handleSubmit, watch, setValue, register, formState, reset } = form;
  const selectedServices = watch("services");
  const selectedBudget = watch("budget");
  const selectedTimeline = watch("timeline");
  const errors = formCopy.errors;

  function toggleService(slug: string) {
    const next = selectedServices.includes(slug)
      ? selectedServices.filter((s) => s !== slug)
      : [...selectedServices, slug];
    setValue("services", next, { shouldValidate: true, shouldTouch: true });
  }

  async function onSubmit(values: BriefFormValues) {
    setStatus("idle");
    const result = await submitForm("brief", values, endpoint);
    if (result.ok) {
      setReference(result.reference ?? "BRIEF-001");
      setSubmittedName(values.name);
      reset({
        ...DEFAULTS,
        budget: briefCopy.budgets[1] ?? briefCopy.budgets[0] ?? "",
        timeline: briefCopy.timelines[0] ?? "",
      });
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex animate-in flex-col items-start gap-5 bg-surface p-8 duration-1000 fade-in md:p-12"
      >
        <CircleCheck className="size-8 text-primary" aria-hidden="true" />
        <h2 className="text-4xl md:text-5xl">
          {briefCopy.successTitle}
        </h2>
        <p className="max-w-xl text-muted-foreground">
          {briefCopy.successMessage
            .replace("{name}", submittedName)
            .replace("{reference}", reference)}
        </p>
        <div className="border-t border-border pt-4">
          <span className="block text-xs tracking-[0.22em] uppercase text-muted-foreground">
            {briefCopy.referenceLabel}
          </span>
          <span className="mt-1 block font-heading text-2xl text-primary">
            {reference}
          </span>
        </div>
        <Button type="button" variant="outline" onClick={() => setStatus("idle")}>
          {briefCopy.startOver}
        </Button>
      </div>
    );
  }

  const servicesErrorCode = formState.errors.services?.message;
  const servicesError =
    servicesErrorCode && servicesErrorCode in errors
      ? errors[servicesErrorCode as keyof typeof errors]
      : undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-8">
      {/* Disciplines */}
      <div>
        <span className="block text-xs tracking-[0.22em] uppercase">{briefCopy.labels.services}</span>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {services.map((s) => {
            const active = selectedServices.includes(s.value);
            return (
              <button
                key={s.value}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(s.value)}
                className={cn(
                  "min-h-10 cursor-pointer border px-4 py-2 text-sm transition-colors duration-700",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-transparent text-foreground hover:border-foreground",
                )}
              >
                {s.label}
              </button>
            );
          })}
        </div>
        {servicesError ? (
          <p className="mt-2 text-sm text-destructive" role="alert">
            {servicesError}
          </p>
        ) : null}
      </div>

      {/* Budget & Timeline */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <span className="block text-xs tracking-[0.22em] uppercase">{briefCopy.labels.budget}</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {briefCopy.budgets.map((budget) => {
              const active = selectedBudget === budget;
              return (
                <button
                  key={budget}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setValue("budget", budget, { shouldValidate: true })}
                  className={cn(
                    "min-h-10 cursor-pointer border px-3 py-2 text-left text-xs transition-colors duration-700 sm:text-sm",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-transparent text-foreground hover:border-foreground",
                  )}
                >
                  {budget}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs tracking-[0.22em] uppercase">{briefCopy.labels.timeline}</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {briefCopy.timelines.map((timeline) => {
              const active = selectedTimeline === timeline;
              return (
                <button
                  key={timeline}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setValue("timeline", timeline, { shouldValidate: true })}
                  className={cn(
                    "min-h-10 cursor-pointer border px-3 py-2 text-left text-xs transition-colors duration-700 sm:text-sm",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-transparent text-foreground hover:border-foreground",
                  )}
                >
                  {timeline}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Brand & Contact */}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          control={control}
          name="brandName"
          label={briefCopy.labels.company}
          placeholder={briefCopy.placeholders.company}
          errorMessages={errors}
        />
        <TextField
          control={control}
          name="website"
          label={briefCopy.labels.website}
          placeholder={briefCopy.placeholders.website}
          optionalLabel={formCopy.optional}
          errorMessages={errors}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <TextField
          control={control}
          name="name"
          label={briefCopy.labels.name}
          placeholder={briefCopy.placeholders.name}
          autoComplete="name"
          errorMessages={errors}
        />
        <TextField
          control={control}
          name="email"
          type="email"
          label={briefCopy.labels.email}
          placeholder={briefCopy.placeholders.email}
          autoComplete="email"
          errorMessages={errors}
        />
        <TextField
          control={control}
          name="phone"
          type="tel"
          inputMode="tel"
          label={briefCopy.labels.phone}
          placeholder={briefCopy.placeholders.phone}
          autoComplete="tel"
          errorMessages={errors}
        />
      </div>

      <TextareaField
        control={control}
        name="summary"
        label={briefCopy.labels.summary}
        placeholder={briefCopy.placeholders.summary}
        rows={5}
        errorMessages={errors}
      />

      <CheckboxField
        control={control}
        name="consent"
        label={
          privacy.href ? (
            <>
              {briefCopy.labels.consent}{" "}
              <a href={privacy.href} className="underline underline-offset-4 hover:text-primary">
                {privacy.label}
              </a>
            </>
          ) : (
            briefCopy.labels.consent
          )
        }
        errorMessages={errors}
      />

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
        {...register("company")}
      />

      {status === "error" ? (
        <p role="alert" className="text-sm text-destructive">
          {formCopy.errorMessage}
        </p>
      ) : null}

      <div>
        <Button
          type="submit"
          size="lg"
          disabled={formState.isSubmitting}
          className="min-h-12 gap-2 px-7 text-sm tracking-[0.22em] uppercase"
        >
          <span>{formState.isSubmitting ? briefCopy.submitting : briefCopy.submit}</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
