'use client';

import { useRef } from 'react';
import { Dialog, DialogBackdrop, DialogDescription, DialogPanel, DialogTitle } from '@headlessui/react';
import { en } from '@/lib/i18n/en';

export type FormFeedbackState = {
  kind: 'success' | 'error';
  title: string;
  message: string;
  detail?: string;
} | null;

type Props = {
  feedback: FormFeedbackState;
  onClose: () => void;
  onRetry?: () => void;
};

export default function FormFeedback({ feedback, onClose, onRetry }: Props) {
  // Keep the last message mounted while the dialog animates out.
  const lastFeedback = useRef<NonNullable<FormFeedbackState> | null>(null);
  if (feedback) lastFeedback.current = feedback;

  const content = feedback ?? lastFeedback.current;
  const isError = content?.kind === 'error';

  return (
    <Dialog open={feedback !== null} onClose={onClose} className="relative z-[100]">
      <DialogBackdrop
        transition
        className="form-feedback-backdrop fixed inset-0 bg-slate-950/70 backdrop-blur-sm duration-300 ease-out data-[closed]:opacity-0"
      />

      <div
        className="fixed inset-0 z-10 flex items-end justify-center p-3 pb-0 sm:items-center sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <DialogPanel
          transition
          className="form-feedback-panel relative max-h-[calc(100dvh-1rem)] w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0b1020] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl shadow-black/40 duration-300 ease-out data-[closed]:translate-y-4 data-[closed]:opacity-0 sm:max-h-none sm:rounded-3xl sm:p-8 sm:data-[closed]:scale-95"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={en.forms.feedback.close}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className="h-4 w-4">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <span
            aria-hidden="true"
            className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${
              isError
                ? 'border-rose-400/25 bg-rose-400/10 text-rose-300'
                : 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
            }`}
          >
            {isError ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                <path d="M12 8v5" />
                <path d="M12 17h.01" />
                <path d="M10.3 3.9 2.4 18a1.8 1.8 0 0 0 1.6 2.7h16a1.8 1.8 0 0 0 1.6-2.7L13.7 3.9a1.9 1.9 0 0 0-3.4 0Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                <path d="m5 12 4 4L19 6" />
              </svg>
            )}
          </span>

          <DialogTitle className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {content?.title}
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-7 text-gray-300">
            {content?.message}
          </DialogDescription>

          {isError && content?.detail ? (
            <p className="form-feedback-detail mt-4 break-words rounded-xl border border-rose-400/20 bg-rose-400/[0.06] px-3 py-2.5 text-xs leading-5 text-rose-200">
              {content.detail}
            </p>
          ) : null}

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            {isError ? (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-gray-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa]"
                >
                  {en.forms.feedback.close}
                </button>
                <button
                  type="button"
                  onClick={onRetry ?? onClose}
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#4f52c9] to-[#8644c5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa] active:scale-[0.98]"
                >
                  {en.forms.feedback.tryAgain}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#4f52c9] to-[#8644c5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa] active:scale-[0.98]"
              >
                {en.forms.feedback.done}
              </button>
            )}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}