/**
 * Form submission. Client-safe: never import data.ts or content JSON here.
 */
import {
  briefFormSchema,
  contactFormSchema,
  type BriefFormInput,
  type ContactFormInput,
  type FormKind,
  type SubmitFormResult,
} from "./schema";

function makeReference(prefix: string): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${code}`;
}

export async function submitForm(
  kind: "contact",
  input: ContactFormInput,
  endpoint: string,
): Promise<SubmitFormResult>;
export async function submitForm(
  kind: "brief",
  input: BriefFormInput,
  endpoint: string,
): Promise<SubmitFormResult>;
export async function submitForm(
  kind: FormKind,
  input: ContactFormInput | BriefFormInput,
  endpoint: string,
): Promise<SubmitFormResult> {
  const parsed =
    kind === "brief" ? briefFormSchema.safeParse(input) : contactFormSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data;
  if (company) return { ok: true, reference: kind === "brief" ? makeReference("BRIEF") : undefined };

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 550));
    return { ok: true, reference: kind === "brief" ? makeReference("BRIEF") : undefined };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...values }),
    });
    if (!res.ok) return { ok: false, error: "network" };
    return { ok: true, reference: kind === "brief" ? makeReference("BRIEF") : undefined };
  } catch {
    return { ok: false, error: "network" };
  }
}
