'use client';

import React from 'react';

const siteTypeOptions = ['سایت شرکتی', 'فروشگاه اینترنتی', 'لندینگ و معرفی', 'سایت شخصی / نمونه‌کار'];
const budgetOptions = ['اقتصادی', 'متوسط', 'حرفه‌ای', 'هنوز مطمئن نیستم'];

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
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium text-gray-400">{label}</span>
      <span className="relative block">
        <select name={name} defaultValue={defaultValue} className={`${inputCls} appearance-none pl-10 [&>option]:bg-slate-900`}>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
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
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </label>
  );
}

export default function OrderForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setDone(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('gmail') ?? '');
    const siteType = String(formData.get('siteType') ?? '');
    const budget = String(formData.get('budget') ?? '');
    const messageRaw = String(formData.get('message') ?? '');
    const message = `[سفارش سایت | نوع: ${siteType} | بودجه: ${budget}]\n${messageRaw}`;

    try {
      const res = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const result = await res.json();
      if (result.success) {
        setDone(true);
        form.reset();
        window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
      } else {
        alert(typeof result.error === 'string' ? result.error : 'خطا در ارسال سفارش');
      }
    } catch {
      alert('خطا در ارسال سفارش');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 py-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-gray-400">نام و نام خانوادگی</span>
          <input name="name" placeholder="مثلاً سید میرشاهی" required className={inputCls} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-gray-400">ایمیل شما</span>
          <input
            name="gmail"
            type="email"
            placeholder="you@example.com"
            required
            dir="ltr"
            className={`${inputCls} english-font text-left`}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField label="نوع سایت" name="siteType" defaultValue="سایت شرکتی" options={siteTypeOptions} />
        <SelectField label="بودجه تقریبی" name="budget" defaultValue="هنوز مطمئن نیستم" options={budgetOptions} />
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-xs font-medium text-gray-400">توضیحات پروژه</span>
        <textarea
          rows={6}
          name="message"
          placeholder="درباره کسب‌وکارتان، صفحات مورد نیاز و هر چیزی که مهم است بنویسید..."
          required
          className={`${inputCls} resize-none leading-8`}
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-l from-[#4f52c9] to-[#8644c5] py-4 text-base font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:scale-[1.01] hover:shadow-purple-500/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 ${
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
              در حال ارسال سفارش...
            </>
          ) : (
            <>
              ثبت سفارش سایت
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </>
          )}
        </span>
      </button>

      <p aria-live="polite">
        {done && (
          <span className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 py-3 text-center text-sm text-emerald-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            سفارشتان ثبت شد! به‌زودی برای بررسی جزئیات با شما تماس می‌گیریم.
          </span>
        )}
      </p>
    </form>
  );
}
