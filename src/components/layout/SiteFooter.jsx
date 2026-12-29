import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS_DETAILS } from '../../config/business.js'

export function SiteFooter() {
  const contactHref = BUSINESS_DETAILS.email
    ? `mailto:${BUSINESS_DETAILS.email}?subject=Gimbiya%20Mall%20Enquiry`
    : '#faq-contact'

  return (
    <footer className="border-t border-border px-4 py-8">
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display font-bold text-brass">{BUSINESS_DETAILS.name}</p>
          {BUSINESS_DETAILS.legalName && <p className="mt-2 text-sm text-text-m">{BUSINESS_DETAILS.legalName}</p>}
          {BUSINESS_DETAILS.registrationNumber && <p className="mt-1 text-xs text-text-d">Registration: {BUSINESS_DETAILS.registrationNumber}</p>}
          <div className="mt-3 space-y-1 text-xs text-text-m">
            {BUSINESS_DETAILS.address && <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{BUSINESS_DETAILS.address}</p>}
            {BUSINESS_DETAILS.email && <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" />{BUSINESS_DETAILS.email}</p>}
            {BUSINESS_DETAILS.phone && <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" />{BUSINESS_DETAILS.phone}</p>}
          </div>
        </div>
        <nav aria-label="Legal links">
          <p className="input-label">Legal</p>
          <div className="grid gap-2 text-sm">
            <Link className="text-text-m hover:text-brass" to="/privacy">Privacy</Link>
            <Link className="text-text-m hover:text-brass" to="/terms">Terms</Link>
            <Link className="text-text-m hover:text-brass" to="/refund">Refund policy</Link>
            <Link className="text-text-m hover:text-brass" to="/cookies">Cookie policy</Link>
          </div>
        </nav>
        <div>
          <p className="input-label">Support</p>
          <a href={contactHref} className="btn btn-secondary mb-4">Contact us</a>
          <a href="#top" className="flex items-center gap-2 text-sm text-text-m hover:text-brass">
            <ArrowUp className="w-4 h-4" />Back to top
          </a>
        </div>
      </div>
      <p className="max-w-7xl mx-auto mt-8 border-t border-border pt-5 font-mono text-xs text-text-d">
        © 2026 Gimbiya Mall
      </p>
    </footer>
  )
}
