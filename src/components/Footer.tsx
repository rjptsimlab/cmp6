import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { services } from '../data/contentRepository';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#252B3A] text-[#F7F4EE]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F7F4EE]/12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#F7F4EE] font-semibold text-lg tracking-tight">
              <BrandMark className="w-5 h-5 text-[#D9CBB9]" />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-[14px] leading-relaxed text-[#D9CBB9] max-w-xs">
              {siteConfig.description}
            </p>
            <p className="font-serif italic text-[19px] leading-snug text-[#F7F4EE]/90 pt-2 max-w-sm">
              {siteConfig.footerStatement}
            </p>
          </div>

          {/* Company Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[13px] font-semibold text-[#D9CBB9]">Company</h2>
            <ul className="space-y-2.5 text-[14px] text-[#F7F4EE]/80">
              <li><Link to="/" className="hover:text-[#FFFFFF] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#FFFFFF] transition-colors">About Us</Link></li>
              <li><Link to="/work" className="hover:text-[#FFFFFF] transition-colors">Work &amp; Concepts</Link></li>
              <li><Link to="/approach" className="hover:text-[#FFFFFF] transition-colors">Our Approach</Link></li>
              <li><Link to="/insights" className="hover:text-[#FFFFFF] transition-colors">Insights</Link></li>
              <li><Link to="/careers" className="hover:text-[#FFFFFF] transition-colors">Careers</Link></li>
              <li><Link to="/partnerships" className="hover:text-[#FFFFFF] transition-colors">Partnerships</Link></li>
              <li><Link to="/faq" className="hover:text-[#FFFFFF] transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[13px] font-semibold text-[#D9CBB9]">Capabilities</h2>
            <ul className="space-y-2.5 text-[14px] text-[#F7F4EE]/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions" className="hover:text-[#FFFFFF] transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#FFFFFF] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/project-brief" className="hover:text-[#FFFFFF] transition-colors">
                  Project Brief Generator
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[13px] font-semibold text-[#D9CBB9]">Contact</h2>
            <div className="space-y-2 text-[14px] text-[#F7F4EE]/80 leading-relaxed">
              <p>{siteConfig.contact.regionLine}</p>
              <p className="text-[12.5px] text-[#D9CBB9]/85">
                Public office address pending confirmation.
              </p>
              <p className="pt-2">
                <Link to="/contact" className="text-[#F7F4EE] underline decoration-[#B87955] underline-offset-4 hover:text-[#D9CBB9]">
                  {siteConfig.contact.email}
                </Link>
              </p>
              <p className="tabular-nums">{siteConfig.contact.phone}</p>
            </div>
            <div className="pt-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#D9CBB9]">
                {siteConfig.social.map((item) => (
                  <Link
                    key={item.label}
                    to="/contact"
                    className="hover:text-[#FFFFFF] transition-colors"
                    title={`${item.label} link (editable placeholder)`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13px] text-[#D9CBB9]/85">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p className="tabular-nums">
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <span className="hidden sm:inline text-[#D9CBB9]/40" aria-hidden="true">·</span>
            <span className="text-[#D49B76]">{siteConfig.origin}</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-[#FFFFFF] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FFFFFF] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/cookies" className="hover:text-[#FFFFFF] transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
