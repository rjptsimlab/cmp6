import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../animations/Reveal';

/**
 * Editable Trust & Verification Registry.
 * Populates cleanly as genuine registrations, certifications, awards,
 * authorized partnerships, client logos, and verified testimonials are added
 * in src/config/siteConfig.ts. Never displays invented credentials.
 */
export function TrustRegistrySection() {
  const { trustRegistry } = siteConfig;

  const emptyGroups = [
    {
      title: 'Registrations',
      items: trustRegistry.registrations,
      emptyNote: 'Verified registration numbers will appear here once authorized for publication.',
      render: (item: { name: string; identifier: string; issuedBy: string }) => (
        <div key={item.identifier} className="text-[14px]">
          <p className="font-medium text-[#252B3A]">{item.name}</p>
          <p className="text-[#5D5C5A] tabular-nums">
            {item.identifier} · {item.issuedBy}
          </p>
        </div>
      ),
    },
    {
      title: 'Certifications',
      items: trustRegistry.certifications,
      emptyNote: 'No certifications claimed until formally issued and verified.',
      render: (item: { name: string; issuer: string; validPeriod: string }) => (
        <div key={item.name} className="text-[14px]">
          <p className="font-medium text-[#252B3A]">{item.name}</p>
          <p className="text-[#5D5C5A]">
            {item.issuer} · {item.validPeriod}
          </p>
        </div>
      ),
    },
    {
      title: 'Awards & Recognitions',
      items: trustRegistry.awards,
      emptyNote: 'Editable section reserved strictly for verified awards and memberships.',
      render: (item: { title: string; organization: string; year: string }) => (
        <div key={item.title} className="text-[14px]">
          <p className="font-medium text-[#252B3A]">{item.title}</p>
          <p className="text-[#5D5C5A] tabular-nums">
            {item.organization} · {item.year}
          </p>
        </div>
      ),
    },
    {
      title: 'Authorized Partnerships',
      items: trustRegistry.authorizedPartners,
      emptyNote: 'Confirmed partner names will be listed here with mutual approval.',
      render: (item: { name: string; scope: string }) => (
        <div key={item.name} className="text-[14px]">
          <p className="font-medium text-[#252B3A]">{item.name}</p>
          <p className="text-[#5D5C5A]">{item.scope}</p>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-[#FFFFFF] py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[13px] font-medium text-[#9B6140]">Trust &amp; Transparency</p>
            <h2 className="text-[clamp(1.7rem,2.6vw,2.25rem)] font-medium text-[#252B3A]">
              Verified Records &amp; Editable Credentials.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#5D5C5A]">
              We publish only verifiable information. Each record category below is structured in
              central configuration so real registrations, partners, logos, and testimonials can be
              activated cleanly as they are approved.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[#E9E5DE]">
            {trustRegistry.officialDetails.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 py-4 border-b border-[#E9E5DE] text-[14.5px]"
              >
                <span className="sm:col-span-4 font-semibold text-[#252B3A]">{row.label}</span>
                <span className="sm:col-span-8 text-[#5D5C5A]">{row.value}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {emptyGroups.map((group) => (
            <div
              key={group.title}
              className="bg-[#F7F4EE] border border-[#E9E5DE] p-6 space-y-3"
            >
              <h3 className="text-[14px] font-semibold text-[#252B3A]">{group.title}</h3>
              {group.items.length === 0 ? (
                <p className="text-[13.5px] leading-relaxed text-[#6E6B66]">
                  {group.emptyNote}
                </p>
              ) : (
                <div className="space-y-3">
                  {(group.items as never[]).map((item) => group.render(item))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Genuine Testimonials & Authorized Client Logos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="border border-[#E9E5DE] p-7 space-y-3">
            <h3 className="text-[15px] font-semibold text-[#252B3A]">Genuine Testimonials</h3>
            {trustRegistry.testimonials.length === 0 ? (
              <p className="text-[14px] leading-relaxed text-[#6E6B66]">
                Approved client quotes—including full name, role, and organization—will appear here
                once authorized. We never invent testimonials or ratings.
              </p>
            ) : (
              <div className="space-y-5">
                {trustRegistry.testimonials.map((t) => (
                  <blockquote key={t.author} className="space-y-2">
                    <p className="font-serif italic text-[19px] text-[#252B3A]">“{t.quote}”</p>
                    <footer className="text-[13px] text-[#5D5C5A]">
                      {t.author} · {t.role}, {t.organization}
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>

          <div className="border border-[#E9E5DE] p-7 space-y-3">
            <h3 className="text-[15px] font-semibold text-[#252B3A]">Authorized Client Logos</h3>
            {trustRegistry.clientLogos.length === 0 ? (
              <p className="text-[14px] leading-relaxed text-[#6E6B66]">
                Organization marks are added only with explicit written permission. No placeholder
                or unauthorized logos are shown.
              </p>
            ) : (
              <div className="flex flex-wrap gap-6 pt-2 text-[15px] font-medium text-[#252B3A]">
                {trustRegistry.clientLogos.map((logo) => (
                  <span key={logo.name}>{logo.name}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
