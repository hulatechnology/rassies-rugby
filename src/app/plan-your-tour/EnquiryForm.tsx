"use client";

import { useRef, useState } from "react";
import { countries } from "@/data/countries";
import { audiences } from "@/data/audiences";
import { CURRENCIES } from "@/lib/currency";
import { useCurrency } from "@/components/CurrencyContext";

const input =
  "mt-1.5 w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-[15px] outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20";
const label = "block text-sm font-semibold text-brand-dark";

const STEPS = ["About you", "Your squad", "Your tour"];

export default function EnquiryForm({
  tours,
  preselected,
}: {
  tours: { slug: string; name: string }[];
  preselected: string[];
}) {
  const { currency } = useCurrency();
  const [sent, setSent] = useState(false);
  const [step, setStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Checks the required fields in the current step and shows the browser's message on the first gap
  function stepIsValid(i: number) {
    const fields = stepRefs.current[i]?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select, textarea") ?? [];
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return false;
      }
    }
    return true;
  }

  function go(to: number) {
    if (to > step && !stepIsValid(step)) return;
    setStep(to);
    stepRefs.current[0]?.closest("form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Pressing Enter in an early step moves on rather than sending
    if (step < STEPS.length - 1) {
      go(step + 1);
      return;
    }
    if (!stepIsValid(step)) return;
    // NOT CONNECTED YET: there is no enquiry email address. Before going live, send this data
    // (new FormData(e.currentTarget)) to the business's email or inbox service.
    setSent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (sent) {
    return (
      <div className="mt-8 rounded-lg bg-white p-8 ring-1 ring-black/5">
        <h2 className="text-3xl font-bold text-brand-dark">Thank you</h2>
        <p className="mt-3 text-neutral-700">
          We have your enquiry and will come back to you with a draft plan and price per person.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 scroll-mt-24">
      {/* Progress bar */}
      <ol className="mb-6 grid grid-cols-3 gap-2">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => (i < step ? go(i) : undefined)}
              disabled={i > step}
              className="w-full text-left disabled:cursor-default"
            >
              <span className={`block h-1.5 rounded-full transition ${i <= step ? "bg-brand-accent" : "bg-black/10"}`} />
              <span className={`mt-2 block text-xs font-bold uppercase tracking-[0.14em] ${i === step ? "text-brand-dark" : "text-neutral-400"}`}>
                {i + 1}. {s}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div ref={(el) => { stepRefs.current[0] = el; }} hidden={step !== 0}>
      <Fieldset title="About you">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" name="name" required />
          <Field label="Your role" name="role" placeholder="Tour manager, coach, teacher…" />
          <Field label="Email" name="email" type="email" required />
          <Field label="Phone" name="phone" type="tel" placeholder="Include country code" />
        </div>
      </Fieldset>
      </div>

      <div ref={(el) => { stepRefs.current[1] = el; }} hidden={step !== 1}>
      <Fieldset title="Your squad">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="School or club name" name="team" required />
          <div>
            <label className={label} htmlFor="country">Country</label>
            <select id="country" name="country" required className={input} defaultValue="">
              <option value="" disabled>Choose…</option>
              {countries.map((c) => (
                <option key={c.slug} value={c.slug === "south-africa" ? "South Africa" : c.name}>
                  {c.slug === "south-africa" ? "South Africa" : c.name}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className={label} htmlFor="teamType">Type of team</label>
            <select id="teamType" name="teamType" required className={input} defaultValue="">
              <option value="" disabled>Choose…</option>
              {audiences.map((a) => (
                <option key={a.slug} value={a.name}>{a.name}</option>
              ))}
            </select>
          </div>
          <Field label="Age grades or league" name="level" placeholder="e.g. U16 and U18, or Division 2" />
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <Field label="Players" name="players" type="number" min={1} required />
          <Field label="Staff" name="staff" type="number" min={0} />
          <Field label="Supporters" name="supporters" type="number" min={0} />
        </div>
      </Fieldset>
      </div>

      <div ref={(el) => { stepRefs.current[2] = el; }} hidden={step !== 2}>
      <Fieldset title="Your tour">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Arriving (roughly)" name="arrive" type="date" />
          <Field label="Leaving (roughly)" name="leave" type="date" />
          <Field label="Number of matches you want" name="matches" type="number" min={1} max={10} />
          <div>
            <label className={label} htmlFor="currency">Quote in</label>
            <select id="currency" name="currency" className={input} defaultValue={currency} key={currency}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>{c.label} ({c.symbol})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6">
          <span className={label}>Sightseeing you are interested in</span>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {tours.map((t) => (
              <label key={t.slug} className="flex items-center gap-2.5 rounded-md bg-white px-3 py-2 text-sm ring-1 ring-black/10 has-[:checked]:ring-2 has-[:checked]:ring-brand-accent">
                <input type="checkbox" name="tours" value={t.name} defaultChecked={preselected.includes(t.slug)} className="h-4 w-4 accent-[#b4432a]" />
                {t.name}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <label className={label} htmlFor="notes">Anything else we should know?</label>
          <textarea id="notes" name="notes" rows={4} className={input} placeholder="Budget, where you are staying, a second team, partners travelling…" />
        </div>
      </Fieldset>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="rounded-full border-2 border-brand-dark px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-dark transition hover:bg-brand-dark hover:text-white">
            Back
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={() => go(step + 1)} className="rounded-full bg-brand-accent px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-brand-accent-dark">
            Next: {STEPS[step + 1]}
          </button>
        ) : (
          <button type="submit" className="rounded-full bg-brand-accent px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-brand-accent-dark">
            Send enquiry
          </button>
        )}
      </div>
    </form>
  );
}

function Fieldset({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-lg bg-white/60 p-6 ring-1 ring-black/5">
      <legend className="px-1 font-display text-2xl font-bold uppercase text-brand-dark">{title}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  label: text,
  name,
  ...rest
}: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className={label} htmlFor={name}>
        {text}
        {rest.required && <span className="text-brand-accent"> *</span>}
      </label>
      <input id={name} name={name} className={input} {...rest} />
    </div>
  );
}
