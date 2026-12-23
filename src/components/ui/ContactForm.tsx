'use client';

import React, { useState, useRef } from 'react';
import { sendContactForm } from '@/lib/emailjs';
import { trackContact } from '@/lib/track';

interface ContactFormProps {
  /** Heading level of the form title, so each page keeps an unbroken heading order. */
  headingLevel?: 'h2' | 'h3';
}

export function ContactForm({ headingLevel = 'h3' }: ContactFormProps) {
  const Heading = headingLevel;
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Preload configuration on mount to match vanilla behavior
  React.useEffect(() => {
    import('@/lib/emailjs').then(({ loadEmailConfig }) => {
      loadEmailConfig();
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Honeypot: hidden field filled only by bots
    const honeypot = formRef.current.elements.namedItem('website') as HTMLInputElement | null;
    if (honeypot?.value) return;

    setIsSubmitting(true);
    setStatus('idle');

    try {
      await sendContactForm(formRef.current);
      setStatus('success');
      trackContact('form');
      formRef.current.reset();
    } catch (error) {
      console.error('Email send error:', error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-panel border border-line bg-white p-5 sm:p-8">
      <Heading className="mb-5 text-heading font-semibold text-text-dark">
        Mesaj Gönderin
      </Heading>
      <form ref={formRef} onSubmit={handleSubmit} id="contact-form">
        {/* Honeypot field - hidden from users, catches spam bots */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Web siteniz</label>
          <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="mb-4">
          <label htmlFor="user_name" className="mb-1.5 block text-[0.9375rem] font-semibold text-text-dark">
            Adınız Soyadınız
          </label>
          <input
            type="text"
            className="field"
            id="user_name"
            name="user_name"
            autoComplete="name"
            enterKeyHint="next"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="user_email" className="mb-1.5 block text-[0.9375rem] font-semibold text-text-dark">
            E-posta Adresiniz
          </label>
          <input
            type="email"
            className="field"
            id="user_email"
            name="user_email"
            autoComplete="email"
            enterKeyHint="next"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="user_phone" className="mb-1.5 block text-[0.9375rem] font-semibold text-text-dark">
            Telefon Numaranız
          </label>
          <input
            type="tel"
            className="field"
            id="user_phone"
            name="user_phone"
            placeholder="0555 000 00 00"
            pattern="[0-9\s\(\)\-\+]{10,15}"
            autoComplete="tel"
            enterKeyHint="next"
          />
          <div className="mt-1.5 text-sm text-text-light">
            İsteğe bağlı - Sizi arayabilmemiz için
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="mb-1.5 block text-[0.9375rem] font-semibold text-text-dark">
            Mesajınız
          </label>
          <textarea
            className="field"
            id="message"
            name="message"
            rows={5}
            enterKeyHint="send"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary mt-2 w-full sm:w-auto"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <span
                aria-hidden="true"
                className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Gönderiliyor...
            </span>
          ) : (
            <span>Mesaj Gönder</span>
          )}
        </button>

        <div role="status" aria-live="polite">
          {status === 'success' && (
            <p className="m-0 mt-4 rounded-control bg-success/8 p-3.5 text-[0.9375rem] font-medium text-success">
              Mesajınız başarıyla gönderildi! En kısa sürede size geri dönüş yapacağım.
            </p>
          )}
          {status === 'error' && (
            <p className="m-0 mt-4 rounded-control bg-danger/8 p-3.5 text-[0.9375rem] font-medium text-danger">
              Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya doğrudan{' '}
              <a href="mailto:psikologasyaozcan@gmail.com" className="underline text-inherit">
                psikologasyaozcan@gmail.com
              </a>{' '}
              adresine yazın.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
