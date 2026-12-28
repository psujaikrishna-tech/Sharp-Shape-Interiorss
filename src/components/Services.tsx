import { Building2, Home, LayoutGrid, Tv } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/business';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const iconClass = 'h-6 w-6 text-[#8C6A2A]';
  switch (icon) {
    case 'home':
      return <Home className={iconClass} strokeWidth={1.4} aria-hidden="true" />;
    case 'kitchen':
      return <LayoutGrid className={iconClass} strokeWidth={1.4} aria-hidden="true" />;
    case 'living':
      return <Tv className={iconClass} strokeWidth={1.4} aria-hidden="true" />;
    case 'office':
      return <Building2 className={iconClass} strokeWidth={1.4} aria-hidden="true" />;
  }
}

export function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-xl">
          <h2
            className="font-serif font-medium tracking-[-0.015em] text-[#1C1C1C]"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
          >
            Core Interior Services
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5852] sm:text-base">
            End-to-end design, material specification, fabrication, and site execution
            tailored for homes and commercial spaces across Chennai.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="group flex flex-col justify-between rounded-sm border border-[#E8E4DC] bg-[#F9F8F6] p-7 transition-colors duration-200 hover:border-[#C5A059] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-serif text-lg font-medium text-[#8C6A2A] tabular-nums">
                  {service.number}.
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#E8E4DC] bg-white">
                  <ServiceIcon icon={service.icon} />
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-serif text-xl font-medium tracking-[-0.01em] text-[#1C1C1C] sm:text-[1.375rem]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5852] sm:text-[0.9375rem]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
