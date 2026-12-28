import { ArrowDownRight, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';
import type { GalleryPhoto } from '../data/gallery';

interface HeroProps {
  primaryPhoto?: GalleryPhoto;
}

function StudioElevationDrawing() {
  return (
    <div className="flex h-full min-h-[360px] w-full flex-col justify-between bg-[#F9F8F6] p-8 sm:min-h-[460px] sm:p-10">
      <div className="flex items-center justify-between text-xs text-[#5C5852]">
        <span className="font-medium tracking-[0.02em] text-[#1C1C1C]">
          Interior Studio · Chennai
        </span>
        <span className="tabular-nums">Adyar 600020</span>
      </div>

      <svg
        viewBox="0 0 420 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto my-6 w-full max-w-[380px]"
        role="img"
        aria-label="Minimalist architectural interior elevation line drawing"
      >
        {/* Outer architectural frame */}
        <rect x="20" y="20" width="380" height="250" stroke="#DDD7CB" strokeWidth="1" />
        {/* Floor datum line */}
        <line x1="8" y1="270" x2="412" y2="270" stroke="#C5A059" strokeWidth="1.25" />

        {/* Architectural wall niche / arch */}
        <path
          d="M66 270V128C66 86.026 100.026 52 142 52C183.974 52 218 86.026 218 128V270"
          stroke="#1C1C1C"
          strokeWidth="1"
          strokeOpacity="0.35"
        />
        <path
          d="M84 270V130C84 97.968 109.968 72 142 72C174.032 72 200 97.968 200 130V270"
          stroke="#C5A059"
          strokeWidth="0.9"
        />

        {/* Suspended pendant lamp */}
        <line x1="142" y1="20" x2="142" y2="112" stroke="#1C1C1C" strokeWidth="0.9" strokeOpacity="0.55" />
        <path d="M118 128C118 117.507 128.745 109 142 109C155.255 109 166 117.507 166 128H118Z" stroke="#1C1C1C" strokeWidth="1" strokeOpacity="0.7" />
        <circle cx="142" cy="131" r="4" stroke="#C5A059" strokeWidth="1" />

        {/* Low bespoke credenza / TV unit */}
        <rect x="64" y="216" width="292" height="36" fill="#FFFFFF" stroke="#1C1C1C" strokeWidth="1" strokeOpacity="0.45" />
        <line x1="137" y1="216" x2="137" y2="252" stroke="#DDD7CB" strokeWidth="1" />
        <line x1="210" y1="216" x2="210" y2="252" stroke="#DDD7CB" strokeWidth="1" />
        <line x1="283" y1="216" x2="283" y2="252" stroke="#DDD7CB" strokeWidth="1" />
        <line x1="92" y1="252" x2="92" y2="270" stroke="#1C1C1C" strokeWidth="1" strokeOpacity="0.45" />
        <line x1="328" y1="252" x2="328" y2="270" stroke="#1C1C1C" strokeWidth="1" strokeOpacity="0.45" />

        {/* Fluted timber wall panel lines */}
        <rect x="252" y="64" width="114" height="128" stroke="#DDD7CB" strokeWidth="1" />
        {[268, 284, 300, 316, 332, 348].map((x) => (
          <line
            key={x}
            x1={x}
            y1="64"
            x2={x}
            y2="192"
            stroke="#C5A059"
            strokeWidth="0.7"
            strokeOpacity="0.55"
          />
        ))}

        {/* Horizontal shelf / accent bar */}
        <line x1="252" y1="146" x2="366" y2="146" stroke="#1C1C1C" strokeWidth="1" strokeOpacity="0.5" />
        {/* Sculptural vessel outline */}
        <path
          d="M294 146C294 134 299 124 306 124H312C319 124 324 134 324 146"
          stroke="#1C1C1C"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />

        {/* Quiet dimension ticks */}
        <line x1="20" y1="288" x2="400" y2="288" stroke="#DDD7CB" strokeWidth="0.75" />
        <line x1="20" y1="283" x2="20" y2="293" stroke="#C5A059" strokeWidth="0.75" />
        <line x1="210" y1="283" x2="210" y2="293" stroke="#C5A059" strokeWidth="0.75" />
        <line x1="400" y1="283" x2="400" y2="293" stroke="#C5A059" strokeWidth="0.75" />
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E4DC] pt-4 text-xs text-[#5C5852]">
        <span>Residential &amp; Commercial Design</span>
        <span>Project photos appear here once uploaded</span>
      </div>
    </div>
  );
}

export function Hero({ primaryPhoto }: HeroProps) {
  return (
    <section id="top" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#5C5852]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C1C1C] tabular-nums">
                <Star
                  className="h-4 w-4 fill-[#C5A059] text-[#C5A059]"
                  aria-hidden="true"
                />
                {BUSINESS.rating}
              </span>
              <span className="tabular-nums">
                ({BUSINESS.reviewCount} Google Reviews)
              </span>
              <span aria-hidden="true" className="text-[#C5A059]">
                ·
              </span>
              <span>{BUSINESS.shortLocation}</span>
            </div>

            <h1
              className="max-w-xl font-serif font-medium tracking-[-0.02em] text-[#1C1C1C] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)', lineHeight: 1.08 }}
            >
              Bespoke home &amp; commercial interiors in Chennai.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-[1.65] text-[#5C5852] sm:text-[1.0625rem]">
              Sharp &amp; Shape Interiors delivers turnkey apartments, villas, modular
              kitchens, custom woodwork, and offices with transparent pricing and
              personal attention from start to handover.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-sm bg-[#C5A059] px-6 py-3.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:bg-[#B48E46] whitespace-nowrap shrink-0"
              >
                Get a Free Consultation
              </a>
              <a
                href="#works"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#1C1C1C]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:border-[#1C1C1C] hover:bg-[#F9F8F6] whitespace-nowrap shrink-0"
              >
                <span>View Client Works</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-center lg:col-span-6">
            <div className="aspect-square w-full overflow-hidden rounded-sm border border-[#E8E4DC] bg-[#F9F8F6] lg:max-h-[520px]">
              {primaryPhoto ? (
                <img
                  src={primaryPhoto.src}
                  alt={primaryPhoto.alt}
                  className={`h-full w-full object-cover ${primaryPhoto.objectPosition ?? 'object-center'}`}
                  loading="eager"
                />
              ) : (
                <StudioElevationDrawing />
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E8E4DC] pt-8 sm:grid-cols-4">
          <div>
            <p className="font-serif text-2xl font-medium text-[#1C1C1C] tabular-nums">
              {BUSINESS.rating} ★
            </p>
            <p className="mt-1 text-xs text-[#5C5852] sm:text-sm">
              Rated across {BUSINESS.reviewCount} reviews
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Adyar
            </p>
            <p className="mt-1 text-xs text-[#5C5852] sm:text-sm">
              Shastri Nagar, Chennai
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Turnkey
            </p>
            <p className="mt-1 text-xs text-[#5C5852] sm:text-sm">
              Homes &amp; commercial spaces
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Open 24 hrs
            </p>
            <p className="mt-1 text-xs text-[#5C5852] sm:text-sm">
              Direct phone &amp; WhatsApp
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
