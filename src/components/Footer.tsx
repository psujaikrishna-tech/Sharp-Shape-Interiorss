import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8E4DC] bg-[#F9F8F6]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="font-serif text-2xl font-medium tracking-[-0.01em] text-[#1C1C1C]"
            >
              {BUSINESS.name}
            </a>
            <p className="mt-2 text-sm text-[#5C5852]">{BUSINESS.category}</p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1C1C1C]">
              <Clock className="h-4 w-4 text-[#8C6A2A]" strokeWidth={1.6} aria-hidden="true" />
              <span>Open 24 Hours</span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-[#1C1C1C]">
              Studio Address
            </h3>
            <address className="mt-3 flex items-start gap-2.5 not-italic text-sm leading-relaxed text-[#1C1C1C]">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A2A]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>{BUSINESS.address}</span>
            </address>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm border border-[#1C1C1C]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:border-[#C5A059] hover:text-[#8C6A2A] whitespace-nowrap shrink-0"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-[#1C1C1C]">
              Direct Contact
            </h3>
            <div className="mt-3 space-y-3 text-sm">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-[#1C1C1C] transition-colors hover:text-[#8C6A2A] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#8C6A2A]" strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-medium text-[#1C1C1C] transition-colors hover:text-[#8C6A2A]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#8C6A2A]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#E8E4DC] pt-6 text-xs text-[#5C5852] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            <a href="#works" className="transition-colors hover:text-[#1C1C1C]">
              Client Works
            </a>
            <a href="#services" className="transition-colors hover:text-[#1C1C1C]">
              Services
            </a>
            <a href="#reviews" className="transition-colors hover:text-[#1C1C1C]">
              Reviews
            </a>
            <a href="#contact" className="transition-colors hover:text-[#1C1C1C]">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
