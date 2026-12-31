"use server";

// Anmälan till Saturnusvänner. Raden skrivs till tabellen `saturnusvanner`
// i Supabase med den publika nyckeln — RLS tillåter bara insert, aldrig läsning.
// Anmälningarna läses i Supabase-panelen (Table Editor).

import { SUPABASE_KEY, SUPABASE_URL } from "./archive";
import { hasLocale } from "./i18n";
import { DEFAULT_DIAL_CODE, internationalPhone } from "./phone";

export type FriendsField = "name" | "email" | "phone" | "consent";

export type FriendsState = {
  status: "idle" | "success" | "already" | "error";
  /** Fields that failed validation. Empty on a server failure. */
  errors: FriendsField[];
  /** What the visitor typed, so the form can be shown again without losing it. */
  values: { name: string; email: string; phoneCode: string; phone: string; message: string };
};

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const text = (form: FormData, key: string, max: number) =>
  String(form.get(key) ?? "").trim().slice(0, max);

export async function signUp(_prev: FriendsState, form: FormData): Promise<FriendsState> {
  const values = {
    name: text(form, "name", 200),
    email: text(form, "email", 320),
    phoneCode: text(form, "phoneCode", 5) || DEFAULT_DIAL_CODE,
    phone: text(form, "phone", 40),
    message: text(form, "message", 2000),
  };
  const lang = String(form.get("lang") ?? "");

  // Honeypot: a field people never see. Bots that fill it get a quiet "thanks".
  if (form.get("hp_confirm") !== null) {
    return { status: "success", errors: [], values };
  }

  const errors: FriendsField[] = [];
  if (!values.name) errors.push("name");
  if (!EMAIL.test(values.email)) errors.push("email");
  // Phone is optional, but when given it is stored with its country code.
  const phone = values.phone ? internationalPhone(values.phoneCode, values.phone) : null;
  if (values.phone && !phone) errors.push("phone");
  if (form.get("consent") !== "on") errors.push("consent");
  if (errors.length > 0) return { status: "error", errors, values };

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/saturnusvanner`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        phone,
        message: values.message || null,
        locale: hasLocale(lang) ? lang : "sv",
        consent: true,
      }),
      cache: "no-store",
    });

    // 409 = the unique index on the email address: already signed up.
    if (res.status === 409) return { status: "already", errors: [], values };
    if (!res.ok) {
      console.error(`Saturnusvänner sign-up failed: ${res.status} ${await res.text()}`);
      return { status: "error", errors: [], values };
    }
  } catch (err) {
    console.error("Saturnusvänner sign-up failed:", err);
    return { status: "error", errors: [], values };
  }

  return { status: "success", errors: [], values };
}
