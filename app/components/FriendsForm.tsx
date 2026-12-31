"use client";

import { useActionState } from "react";
import { signUp, type FriendsState } from "../lib/friends";
import type { Dictionary } from "../lib/dictionaries";
import type { Locale } from "../lib/i18n";
import { DEFAULT_DIAL_CODE, DIAL_CODES } from "../lib/phone";

const INITIAL: FriendsState = {
  status: "idle",
  errors: [],
  values: { name: "", email: "", phoneCode: DEFAULT_DIAL_CODE, phone: "", message: "" },
};

const control =
  "mt-2 block border border-white/50 bg-black/40 px-3 py-2 text-white placeholder:text-white/40 transition-colors focus:border-white focus:outline-none aria-invalid:border-[#ff5252]";
const field = `${control} w-full`;

/** Sign-up form for Saturnusvänner; saves straight to Supabase via a server action. */
export default function FriendsForm({
  lang,
  t,
}: {
  lang: Locale;
  t: Dictionary["friends"]["form"];
}) {
  const [state, action, pending] = useActionState(signUp, INITIAL);

  if (state.status === "success" || state.status === "already") {
    const already = state.status === "already";
    return (
      <div role="status" className="mt-10 border border-white/50 px-6 py-8">
        <h2 className="text-lg font-semibold">
          {already ? t.alreadyHeading : t.successHeading}
        </h2>
        <p className="mt-2 text-white/80">{already ? t.already : t.success}</p>
      </div>
    );
  }

  const bad = (name: FriendsState["errors"][number]) => state.errors.includes(name);
  const optional = <span className="text-white/50"> ({t.optional})</span>;
  const error = (name: FriendsState["errors"][number]) =>
    bad(name) && (
      <p id={`${name}-error`} className="mt-1 text-sm text-[#ff5252]">
        {t.errors[name]}
      </p>
    );

  return (
    <form action={action} noValidate className="mt-10 space-y-6">
      <input type="hidden" name="lang" value={lang} />

      {/* Honeypot — hidden from people, tempting for bots. A checkbox, because
          browsers and password managers autofill hidden text fields (which made
          real sign-ups look like bots) but never tick a checkbox. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="checkbox" name="hp_confirm" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="block">
        {t.name}
        <input
          type="text"
          name="name"
          required
          maxLength={200}
          autoComplete="name"
          defaultValue={state.values.name}
          aria-invalid={bad("name") || undefined}
          aria-describedby={bad("name") ? "name-error" : undefined}
          className={field}
        />
        {error("name")}
      </label>

      <label className="block">
        {t.email}
        <input
          type="email"
          name="email"
          required
          maxLength={320}
          autoComplete="email"
          defaultValue={state.values.email}
          aria-invalid={bad("email") || undefined}
          aria-describedby={bad("email") ? "email-error" : undefined}
          className={field}
        />
        {error("email")}
      </label>

      <div>
        <label htmlFor="phone">
          {t.phone}
          {optional}
        </label>
        <div className="flex gap-2">
          <select
            name="phoneCode"
            aria-label={t.phoneCode}
            autoComplete="tel-country-code"
            defaultValue={state.values.phoneCode}
            // key: React resets uncontrolled fields after an action; this keeps the choice.
            key={state.values.phoneCode}
            className={`${control} shrink-0 bg-black`}
          >
            {DIAL_CODES.map((d) => (
              <option key={d.code} value={d.code}>
                {d.code} {d.country}
              </option>
            ))}
          </select>
          <input
            id="phone"
            type="tel"
            name="phone"
            maxLength={40}
            autoComplete="tel-national"
            placeholder="70 123 45 67"
            defaultValue={state.values.phone}
            aria-invalid={bad("phone") || undefined}
            aria-describedby={bad("phone") ? "phone-error" : undefined}
            className={`${control} min-w-0 flex-1`}
          />
        </div>
        {error("phone")}
      </div>

      <label className="block">
        {t.message}
        {optional}
        <textarea
          name="message"
          rows={4}
          maxLength={2000}
          defaultValue={state.values.message}
          className={`${field} resize-y`}
        />
      </label>

      <div>
        <label className="flex items-start gap-3 text-sm text-white/80">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={bad("consent") || undefined}
            aria-describedby={bad("consent") ? "consent-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-white"
          />
          <span>{t.consent}</span>
        </label>
        {error("consent")}
        <p className="mt-2 text-sm text-white/50">{t.privacy}</p>
      </div>

      {state.status === "error" && state.errors.length === 0 && (
        <p role="alert" className="text-sm text-[#ff5252]">
          {t.errors.server}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="border border-white/50 px-6 py-2 text-white/80 transition-colors hover:border-white hover:text-white disabled:opacity-50"
      >
        {pending ? t.submitting : t.submit}
      </button>
    </form>
  );
}
