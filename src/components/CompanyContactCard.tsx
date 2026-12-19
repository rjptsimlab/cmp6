import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

interface CompanyContactCardProps {
  compact?: boolean;
  showContactLink?: boolean;
}

/**
 * Single consistent company contact identity block shared across
 * Contact, Careers, and Partnerships pages. Exposes official company
 * placeholder channels only—never personal email addresses or phone numbers.
 */
export function CompanyContactCard({
  compact = false,
  showContactLink = false,
}: CompanyContactCardProps) {
  return (
    <div className={`bg-[#F7F4EE] border border-[#E9E5DE] ${compact ? 'p-6 space-y-4' : 'p-7 md:p-8 space-y-5'}`}>
      <div className="space-y-1">
        <p className="text-[12.5px] text-[#9B6140] font-medium">Official Company Contact</p>
        <h2 className="text-[20px] font-medium text-[#252B3A]">{siteConfig.name}</h2>
      </div>

      <div className="space-y-3.5 text-[14.5px] text-[#5D5C5A] border-t border-[#E9E5DE] pt-5">
        <div>
          <p className="text-[12px] text-[#6E6B66]">General Email</p>
          <p className="text-[#252B3A] font-medium">{siteConfig.contact.email}</p>
        </div>
        <div>
          <p className="text-[12px] text-[#6E6B66]">Business Phone</p>
          <p className="text-[#252B3A] tabular-nums">{siteConfig.contact.phone}</p>
        </div>
        <div>
          <p className="text-[12px] text-[#6E6B66]">Origin &amp; Availability</p>
          <p className="text-[#252B3A] font-medium">{siteConfig.contact.regionLine}</p>
          {!compact && <p className="text-[13px] mt-1">{siteConfig.contact.addressNote}</p>}
        </div>
        <div>
          <p className="text-[12px] text-[#6E6B66]">Working Hours</p>
          <p>{siteConfig.contact.hours}</p>
        </div>
      </div>

      <p className="text-[12px] text-[#6E6B66] pt-4 border-t border-[#E9E5DE]">
        {siteConfig.contact.note}
      </p>

      {showContactLink && (
        <Link
          to="/contact"
          className="inline-block text-[13.5px] font-medium text-[#252B3A] underline underline-offset-4 hover:text-[#9B6140]"
        >
          Open Project Enquiry Form
        </Link>
      )}
    </div>
  );
}
