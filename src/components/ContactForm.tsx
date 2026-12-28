import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS,
  PROPERTY_TYPES,
  buildWhatsAppUrl,
} from '../data/business';

interface FormValues {
  fullName: string;
  phone: string;
  locality: string;
  propertyType: (typeof PROPERTY_TYPES)[number];
  projectScope: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  phone: '',
  locality: '',
  propertyType: '3BHK',
  projectScope: '',
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = values.fullName.trim();
    const digitsOnly = values.phone.replace(/\D/g, '');
    const trimmedLocality = values.locality.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 8) {
      setError('Please enter a valid phone number so we can reach you.');
      return;
    }
    if (trimmedLocality.length < 2) {
      setError('Please enter your locality in Chennai.');
      return;
    }

    setError('');
    setSubmitted({
      ...values,
      fullName: trimmedName,
      phone: values.phone.trim(),
      locality: trimmedLocality,
      projectScope: values.projectScope.trim(),
    });
  };

  const whatsappInquiryUrl = submitted
    ? buildWhatsAppUrl(
        [
          `Hello Sharp & Shape Interiors, I would like to request a consultation and estimate.`,
          `Name: ${submitted.fullName}`,
          `Phone: ${submitted.phone}`,
          `Locality: ${submitted.locality}`,
          `Property Type: ${submitted.propertyType}`,
          submitted.projectScope ? `Project Scope: ${submitted.projectScope}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      )
    : BUSINESS.whatsappBase;

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2
              className="font-serif font-medium tracking-[-0.015em] text-[#1C1C1C]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
            >
              Request a Consultation &amp; Estimate
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-[#5C5852] sm:text-base">
              Share your property type, Chennai locality, and scope of work. You can
              forward your details directly to our Adyar studio on WhatsApp for a fast
              response.
            </p>

            <div className="mt-9 space-y-5 border-t border-[#E8E4DC] pt-7">
              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6A2A]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5C5852]">Phone</p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-0.5 inline-block text-base font-semibold text-[#1C1C1C] transition-colors hover:text-[#8C6A2A] tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6A2A]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5C5852]">WhatsApp</p>
                  <a
                    href={BUSINESS.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-base font-semibold text-[#1C1C1C] transition-colors hover:text-[#8C6A2A]"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6A2A]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5C5852]">Studio Hours</p>
                  <p className="mt-0.5 text-base font-medium text-[#1C1C1C]">
                    Open 24 Hours
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#E8E4DC] bg-[#F9F8F6] p-6 sm:p-9">
              {submitted ? (
                <div className="py-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className="h-6 w-6 shrink-0 text-[#8C6A2A]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-2xl font-medium text-[#1C1C1C]">
                      Inquiry Ready to Send
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C5852] sm:text-base">
                    Thank you, <span className="font-semibold text-[#1C1C1C]">{submitted.fullName}</span>.
                    Your project details for{' '}
                    <span className="font-semibold text-[#1C1C1C]">
                      {submitted.propertyType} · {submitted.locality}
                    </span>{' '}
                    are prepared. Send them on WhatsApp now to connect directly with
                    our studio.
                  </p>

                  <dl className="mt-6 space-y-2 border-y border-[#E8E4DC] py-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5C5852]">Phone</dt>
                      <dd className="font-medium text-[#1C1C1C] tabular-nums">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5C5852]">Locality</dt>
                      <dd className="font-medium text-[#1C1C1C]">
                        {submitted.locality}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5C5852]">Property Type</dt>
                      <dd className="font-medium text-[#1C1C1C]">
                        {submitted.propertyType}
                      </dd>
                    </div>
                    {submitted.projectScope && (
                      <div className="pt-2">
                        <dt className="text-[#5C5852]">Project Scope</dt>
                        <dd className="mt-1 font-medium text-[#1C1C1C]">
                          {submitted.projectScope}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-6 py-3.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:bg-[#B48E46]"
                    >
                      <MessageCircle
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setValues(INITIAL_VALUES);
                      }}
                      className="inline-flex items-center justify-center rounded-sm border border-[#1C1C1C]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:border-[#1C1C1C]"
                    >
                      Edit or Start New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-sm font-medium text-[#1C1C1C]"
                      >
                        Full Name <span className="text-[#8C6A2A]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(event) =>
                          setValues((prev) => ({ ...prev, fullName: event.target.value }))
                        }
                        placeholder="Your full name"
                        className="w-full rounded-sm border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#1C1C1C] placeholder:text-[#8E8980] transition-colors focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-[#1C1C1C]"
                      >
                        Phone Number <span className="text-[#8C6A2A]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(event) =>
                          setValues((prev) => ({ ...prev, phone: event.target.value }))
                        }
                        placeholder="e.g., 98400 00000"
                        className="w-full rounded-sm border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#1C1C1C] placeholder:text-[#8E8980] transition-colors focus:border-[#C5A059] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="locality"
                        className="mb-1.5 block text-sm font-medium text-[#1C1C1C]"
                      >
                        Chennai Locality <span className="text-[#8C6A2A]">*</span>
                      </label>
                      <input
                        id="locality"
                        name="locality"
                        type="text"
                        required
                        value={values.locality}
                        onChange={(event) =>
                          setValues((prev) => ({ ...prev, locality: event.target.value }))
                        }
                        placeholder="Adyar, Besant Nagar, ECR, Anna Nagar..."
                        className="w-full rounded-sm border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#1C1C1C] placeholder:text-[#8E8980] transition-colors focus:border-[#C5A059]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="propertyType"
                        className="mb-1.5 block text-sm font-medium text-[#1C1C1C]"
                      >
                        Property Type
                      </label>
                      <select
                        id="propertyType"
                        name="propertyType"
                        value={values.propertyType}
                        onChange={(event) =>
                          setValues((prev) => ({
                            ...prev,
                            propertyType: event.target
                              .value as (typeof PROPERTY_TYPES)[number],
                          }))
                        }
                        className="w-full rounded-sm border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#1C1C1C] transition-colors focus:border-[#C5A059]"
                      >
                        {PROPERTY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectScope"
                      className="mb-1.5 block text-sm font-medium text-[#1C1C1C]"
                    >
                      Project Scope
                    </label>
                    <textarea
                      id="projectScope"
                      name="projectScope"
                      rows={4}
                      value={values.projectScope}
                      onChange={(event) =>
                        setValues((prev) => ({
                          ...prev,
                          projectScope: event.target.value,
                        }))
                      }
                      placeholder="Full-home turnkey interiors, modular kitchen, wardrobes, TV unit, office fit-out, expected timeline..."
                      className="w-full resize-y rounded-sm border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#1C1C1C] placeholder:text-[#8E8980] transition-colors focus:border-[#C5A059]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-sm border border-[#B44C3E]/30 bg-[#FDF4F2] px-4 py-2.5 text-sm font-medium text-[#8C2F22]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-sm bg-[#C5A059] px-7 py-3.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:bg-[#B48E46]"
                    >
                      Request Consultation
                    </button>
                    <p className="text-xs text-[#5C5852]">
                      Direct studio response via phone or WhatsApp
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
