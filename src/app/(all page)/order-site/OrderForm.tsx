'use client';

import React from 'react';
import { en } from '@/lib/i18n/en';
import FormFeedback, { type FormFeedbackState } from '@/app/components/custom/formFeedback';

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-gray-200 placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-[#6366f1] focus:bg-white/[0.07] focus:ring-4 focus:ring-[#6366f1]/15';

function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium text-gray-400">{label}</span>
      <span className="relative block">
        <select name={name} defaultValue={defaultValue} className={`${inputCls} appearance-none pr-10 [&>option]:bg-slate-900`}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </label>
  );
}

export default function OrderForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<FormFeedbackState>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('gmail') ?? '');
    const siteType = String(formData.get('siteType') ?? '');
    const budget = String(formData.get('budget') ?? '');
    const messageRaw = String(formData.get('message') ?? '').trim();

    const siteTypeLabel = en.order.form.siteTypes.find((item) => item.value === siteType)?.label ?? siteType;
    const budgetLabel = en.order.form.budgets.find((item) => item.value === budget)?.label ?? budget;
    const details = [en.order.form.messagePrefix(siteTypeLabel, budgetLabel), messageRaw]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message: details }),
      });
      const result = await res.json().catch(() => null);
      if (res.ok && result?.success) {
        form.reset();
        setFeedback({
          kind: 'success',
          title: en.order.form.successTitle,
          message: en.order.form.success,
        });
      } else {
        setFeedback({
          kind: 'error',
          title: en.order.form.errorTitle,
          message: en.order.form.error,
          detail: typeof result?.error === 'string' ? result.error : undefined,
        });
      }
    } catch {
      setFeedback({
        kind: 'error',
        title: en.order.form.errorTitle,
        message: en.order.form.error,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5 py-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-gray-400">{en.order.form.nameLabel}</span>
          <input name="name" placeholder={en.order.form.namePlaceholder} required className={inputCls} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-gray-400">{en.order.form.emailLabel}</span>
          <input
            name="gmail"
            type="email"
            placeholder={en.forms.emailPlaceholder}
            required
            dir="ltr"
            className={`${inputCls} text-left`}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField
          label={en.order.form.siteTypeLabel}
          name="siteType"
          defaultValue={en.order.form.siteTypes[0].value}
          options={en.order.form.siteTypes}
        />
        <SelectField
          label={en.order.form.budgetLabel}
          name="budget"
          defaultValue={en.order.form.budgets[0].value}
          options={en.order.form.budgets}
        />
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-xs font-medium text-gray-400">{en.order.form.messageLabel}</span>
        <textarea
          rows={6}
          name="message"
          placeholder={en.order.form.messagePlaceholder}
          required
          className={`${inputCls} resize-none leading-8`}
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-[#4f52c9] to-[#8644c5] py-4 text-base font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:scale-[1.01] hover:shadow-purple-500/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 ${
          isSubmitting ? 'cursor-wait' : 'cursor-pointer'
        }`}
      >
        <span className="relative z-10 flex items-center justify-center gap-2.5">
          {isSubmitting ? (
            <>
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
              </svg>
              {en.order.form.submitting}
            </>
          ) : (
            <>
              {en.order.form.submit}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </>
          )}
        </span>
      </button>

    </form>
    <FormFeedback
      feedback={feedback}
      onClose={() => setFeedback(null)}
      onRetry={() => {
        setFeedback(null);
        formRef.current?.requestSubmit();
      }}
    />
    </>
  );
}