import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { COMPANY_INFO } from '../../data/company';
import { AnimatedButton } from '../Buttons/AnimatedButton';

const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Full name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid business or personal email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number (at least 7 digits).')
    .max(30, 'Phone number must be 30 characters or fewer.')
    .regex(/^[+\d\s().-]+$/, 'Phone number may only include digits, spaces, +, -, and parentheses.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a subject for your inquiry.')
    .max(160, 'Subject must be 160 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please include at least 10 characters describing your inquiry.')
    .max(2500, 'Message must be 2500 characters or fewer.'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

interface ContactFormProps {
  initialSubject?: string;
}

interface SubmissionSuccessState {
  referenceId: string;
  receivedAt: string;
  deliveredByEmail: boolean;
  recipientEmail: string;
  mailtoHref?: string;
}

function buildMailtoHref(
  recipientEmail: string,
  referenceId: string,
  values: ContactFormValues
): string {
  const emailSubject = `[${referenceId}] ${values.subject}`;
  const emailBody = [
    `Reference: ${referenceId}`,
    `Full Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    '',
    'Message:',
    values.message,
  ].join('\n');

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
}

export function ContactForm({ initialSubject = '' }: ContactFormProps) {
  const [serverSuccess, setServerSuccess] = useState<SubmissionSuccessState | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const recipientEmail = COMPANY_INFO.contact.email.value;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      subject: initialSubject,
      message: '',
    },
  });

  useEffect(() => {
    if (initialSubject) {
      setValue('subject', initialSubject);
    }
  }, [initialSubject, setValue]);

  const endpoint =
    import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '/api/contact';

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    setServerSuccess(null);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      const contentType = response.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');

      if (!isJson && (response.status === 404 || response.status === 405 || response.ok)) {
        // Static hosting (e.g. cPanel / Hostinger public_html without Node.js API):
        // Provide direct pre-filled email handoff rather than failing or faking delivery.
        const fallbackRef = `NST-${Date.now().toString(36).toUpperCase()}`;
        setServerSuccess({
          referenceId: fallbackRef,
          receivedAt: new Date().toISOString(),
          deliveredByEmail: false,
          recipientEmail,
          mailtoHref: buildMailtoHref(recipientEmail, fallbackRef, values),
        });
        reset({
          fullName: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        deliveredByEmail?: boolean;
        recipientEmail?: string;
        referenceId?: string;
        receivedAt?: string;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        throw new Error(
          payload?.error || 'Unable to submit your inquiry at this time. Please try again.'
        );
      }

      const targetEmail = payload.recipientEmail || recipientEmail;
      const delivered = Boolean(payload.deliveredByEmail);
      const referenceId = payload.referenceId || `NST-${Date.now().toString(36).toUpperCase()}`;

      setServerSuccess({
        referenceId,
        receivedAt: payload.receivedAt || new Date().toISOString(),
        deliveredByEmail: delivered,
        recipientEmail: targetEmail,
        mailtoHref: delivered
          ? undefined
          : buildMailtoHref(targetEmail, referenceId, values),
      });

      reset({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'A network error occurred while submitting your inquiry.';
      setServerError(message);
    }
  };

  const inputBaseClass =
    'w-full min-h-[44px] rounded-md border bg-white px-4 py-2.5 text-sm text-black placeholder:text-[#555555]/60 transition-colors focus:outline-none focus:ring-2';

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-md border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:p-10"
    >
      <div className="mb-7 border-b border-[#E5E7EB] pb-5">
        <p className="text-xs font-bold tracking-[0.14em] text-[#14337A] uppercase">
          Inquiry Form
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-black">Send Us a Message</h2>
        <p className="mt-2 text-sm text-[#555555]">
          Complete the form below to send your inquiry directly to{' '}
          <a
            href={`mailto:${recipientEmail}`}
            className="font-semibold text-[#14337A] underline-offset-4 hover:text-[#D93325] hover:underline"
          >
            {recipientEmail}
          </a>
          .
        </p>
      </div>

      {serverSuccess && serverSuccess.deliveredByEmail && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-bold">Inquiry Sent to {serverSuccess.recipientEmail}</p>
            <p className="mt-1 text-emerald-900">
              Your message has been delivered to our team under reference{' '}
              <span className="font-semibold tabular-nums">{serverSuccess.referenceId}</span>.
            </p>
          </div>
        </div>
      )}

      {serverSuccess && !serverSuccess.deliveredByEmail && (
        <div
          role="status"
          className="mb-6 rounded-md border border-[#14337A]/25 bg-[#F5F7FA] p-4 text-sm text-black"
        >
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#14337A]" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#14337A]">
                Inquiry Recorded (Ref:{' '}
                <span className="tabular-nums">{serverSuccess.referenceId}</span>)
              </p>
              <p className="mt-1 leading-relaxed text-[#555555]">
                Server SMTP credentials are not configured yet, so automatic inbox forwarding is
                paused. Click below to send this pre-filled inquiry directly to{' '}
                <span className="font-semibold text-black">{serverSuccess.recipientEmail}</span>{' '}
                from your email app.
              </p>
              {serverSuccess.mailtoHref && (
                <a
                  href={serverSuccess.mailtoHref}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#14337A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0E2458]"
                >
                  <span>Send via Email App to {serverSuccess.recipientEmail}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-md border border-[#D93325]/35 bg-[#D93325]/5 p-4 text-sm text-[#B8261A]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D93325]" aria-hidden="true" />
          <div>
            <p className="font-bold">Submission Error</p>
            <p className="mt-1">{serverError}</p>
            <a
              href={`mailto:${recipientEmail}`}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#14337A] underline-offset-4 hover:underline"
            >
              <span>Email {recipientEmail} directly</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-black">
            Full Name <span className="text-[#D93325]" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={`${inputBaseClass} ${
              errors.fullName
                ? 'border-[#D93325] focus:ring-[#D93325]/25'
                : 'border-[#E5E7EB] focus:border-[#14337A] focus:ring-[#14337A]/20'
            }`}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs font-medium text-[#D93325]">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-black">
            Email Address <span className="text-[#D93325]" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`${inputBaseClass} ${
              errors.email
                ? 'border-[#D93325] focus:ring-[#D93325]/25'
                : 'border-[#E5E7EB] focus:border-[#14337A] focus:ring-[#14337A]/20'
            }`}
            {...register('email')}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-[#D93325]">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-black">
            Phone Number <span className="text-[#D93325]" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+974 ..."
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={`${inputBaseClass} ${
              errors.phone
                ? 'border-[#D93325] focus:ring-[#D93325]/25'
                : 'border-[#E5E7EB] focus:border-[#14337A] focus:ring-[#14337A]/20'
            }`}
            {...register('phone')}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-[#D93325]">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Subject */}
        <div className="sm:col-span-2">
          <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-black">
            Subject <span className="text-[#D93325]" aria-hidden="true">*</span>
          </label>
          <input
            id="subject"
            type="text"
            placeholder="Product inquiry, wholesale partnership, or general question"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            className={`${inputBaseClass} ${
              errors.subject
                ? 'border-[#D93325] focus:ring-[#D93325]/25'
                : 'border-[#E5E7EB] focus:border-[#14337A] focus:ring-[#14337A]/20'
            }`}
            {...register('subject')}
          />
          {errors.subject && (
            <p id="subject-error" className="mt-1.5 text-xs font-medium text-[#D93325]">
              {errors.subject.message}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-black">
            Message <span className="text-[#D93325]" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Share details about the products or trading requirements you would like to discuss."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-black placeholder:text-[#555555]/60 transition-colors focus:outline-none focus:ring-2 ${
              errors.message
                ? 'border-[#D93325] focus:ring-[#D93325]/25'
                : 'border-[#E5E7EB] focus:border-[#14337A] focus:ring-[#14337A]/20'
            }`}
            {...register('message')}
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs font-medium text-[#D93325]">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-[#555555]">
          Fields marked with <span className="font-semibold text-[#D93325]">*</span> are required.
        </p>

        <AnimatedButton type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Inquiry</span>
            </>
          )}
        </AnimatedButton>
      </div>
    </form>
  );
}
