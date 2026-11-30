"use client"
import React from 'react'
import Button from '../ui/buttons'
import Link from 'next/link'
import { en } from '@/lib/i18n/en'
import { social } from '@/lib/social'
import FormFeedback, { type FormFeedbackState } from './formFeedback'

function FormTtl() {
    return (
        <div className='flex flex-col gap-1'>
            <h2 className="flex justify-between font-bold text-xl sm:text-2xl lg:text-3xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
                <span>{en.forms.title}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-share2 lucide-share-2 w-10 h-10 text-[#6366f1] opacity-50"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line></svg>
            </h2>
            <p className="w-full text-sm text-gray-400 font-small md:text-md lg:text-lg">
                {en.forms.subtitle}
            </p>
        </div>
    )
}

type propsForm= {
    children: React.ReactNode,
}

function Form({children}:propsForm) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<FormFeedbackState>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return; // guard against double submits

    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('gmail'),
      message: formData.get('message')
    };

    try {
      const res = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => null);
      if (res.ok && result?.success) {
        form.reset();
        setFeedback({
          kind: 'success',
          title: en.forms.successTitle,
          message: en.forms.success,
        });
      } else {
        setFeedback({
          kind: 'error',
          title: en.forms.errorTitle,
          message: en.forms.error,
          detail: typeof result?.error === 'string' ? result.error : undefined,
        });
      }
    } catch {
      setFeedback({
        kind: 'error',
        title: en.forms.errorTitle,
        message: en.forms.error,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <form ref={formRef} className='flex flex-col gap-4 py-6' onSubmit={handleSubmit}>
        {React.Children.map(children, child => {
          if (React.isValidElement<FormSubmitProps>(child) && child.type === FormSubmit) {
            return React.cloneElement(child, { disabled: isSubmitting });
          }
          return child;
        })}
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
  )
}

type propsInput= {
    children: React.ReactNode,
    id: string,
    placeHolder: string,
    type?: string,
    textarea?: boolean

}
function FormInput({children, id, placeHolder, type, textarea}:propsInput) {
  return (
    <div className='relative w-full duration-300 rounded-2xl group transation-all'>
        <label className='absolute left-3 top-7 translate-y-[-50%] text-sm font-semibold text-gray-300 transation-all duration-300' htmlFor={id}>{children}</label>
        {textarea?
        <textarea rows={5} className='w-full bg-white/10 pl-12 px-3 py-4 resize-none border border-white/10 rounded-2xl text-gray-300 focus:border-[#6366f1] h-full outline-none fous:text-white transation-all duration-300' name={id} placeholder={placeHolder} id={id}></textarea>
        :
        <input className='w-full bg-white/10 pl-12 px-3 py-4 border border-white/10 rounded-2xl text-gray-300 focus:border-[#6366f1] focus:outline-none fous:text-white transation-all duration-300' name={id} placeholder={placeHolder} id={id} type={type ?? "text"} />
        }
    </div>
  )
}

type FormSubmitProps={
  disabled?: boolean
}
function FormSubmit({ disabled }: FormSubmitProps) {
  return (
    <Button
      name=''
      type='submit'
      disabled={disabled}
      className={`w-full flex items-center justify-center gap-3 bg-[#6366f1] text-white py-4 rounded-2xl hover:bg-[#4f46e5] transition-all duration-300 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      choose='none'
      send='none'
    >
      {disabled ? en.forms.sending : en.forms.submit}
    </Button>
  )
}

const TelegramIcon = ({className}: {className?: string}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>
)

/** Prominent Telegram contact strip: the fastest way to reach us. */
export function TelegramBanner() {
  if (social.telegramContacts.length === 0) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#229ED9]/30 bg-gradient-to-r from-[#229ED9]/10 via-[#229ED9]/5 to-transparent p-4 md:p-5">
      <div aria-hidden="true" className="pointer-events-none absolute -top-10 left-8 h-28 w-28 rounded-full bg-[#229ED9]/15 blur-2xl" />
      <div className="relative flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#229ED9] text-white shadow-md shadow-[#229ED9]/30">
            <TelegramIcon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="font-bold text-white">{en.forms.telegramTitle}</p>
            <p className="text-xs text-gray-400">{en.forms.telegramDescription}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          {social.telegramContacts.map((contact) => (
            <Link
              key={contact.url}
              href={contact.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 items-center gap-3 rounded-xl border border-[#229ED9]/40 bg-[#229ED9]/15 px-4 py-3 transition-all duration-300 hover:scale-[1.02] hover:bg-[#229ED9]/25 active:scale-[0.98]"
            >
              <TelegramIcon className="h-6 w-6 shrink-0 text-[#229ED9]" />
              <span className="flex min-w-0 flex-col">
                <span className="text-sm font-semibold text-white">{en.forms.telegramTo(contact.handle || en.forms.telegramLabel)}</span>
                <span dir="ltr" className="text-[11px] text-gray-400">{contact.url.replace(/^https?:\/\//, '')}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}


function FormContact(){
    if (!social.githubUrl && social.telegramContacts.length === 0) return null;

    return (
        <div className="flex flex-col gap-4 px-3 py-6 md:px-8 bg-white/5 rounded-2xl">
          <div className="flex items-center gap-4">
            <hr className='w-8 h-1 my-4 text-indigo-500 bg-indigo-500 rounded-full' />
            <span className="text-white text-md md:text-lg lg:text-xl">{en.forms.contactTitle}</span>
          </div>
          <div className="flex flex-col gap-3">
            {social.githubUrl && (
              <Contact name={en.a11y.github} desc={social.githubUsername ? `github.com/${social.githubUsername}` : 'github.com'} color='#ffffff12' href={social.githubUrl}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white transition-all duration-500 group-hover:scale-105"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              </Contact>
            )}
            {social.telegramContacts.map((contact) => (
              <Contact key={contact.url} name={en.forms.telegramLabel} desc={contact.handle || contact.url.replace(/^https?:\/\//, '')} color='#229ED91A' href={contact.url}>
                <TelegramIcon className="w-6 h-6 text-[#229ED9] transition-all duration-500 group-hover:scale-105" />
              </Contact>
            ))}
          </div>
        </div>
    )
}

type propsContact= {
  children: React.ReactNode
  name: string
  desc: string
  color: string
  href: string
}

function Contact({children, name, desc, color, href}:propsContact) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" className="relative flex gap-4 px-3 py-3 transition-all duration-300 border rounded-lg group bg-white/5 hover:bg-white/10 border-white/10 hover:cursor-pointer">
      <div className="flex items-center vertical-middle p-2 inset-0 rounded-md transition-all duration-500 hover:scale-110" style={{ backgroundColor: color }}>
        {children}
       </div>
       <div className="flex flex-col justify-center text-gray-300">
         <p className='m-0 font-semibold text-white text-md'>{name}</p>
         <span dir='ltr' className='m-0 text-sm font-medium text-gray-400'>{desc}</span>
      </div>
    </Link>
  )
}

export {FormTtl, Form, FormInput, FormSubmit, FormContact}