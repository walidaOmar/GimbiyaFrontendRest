import { Link } from 'react-router-dom'

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This draft explains how Gimbiya Mall may collect, use and protect account and transaction information.',
    sections: [
      ['Information we process', 'Account details, delivery information, order records, security data and support communications.'],
      ['How information is used', 'To provide marketplace services, prevent fraud, process orders, communicate status and meet legal obligations.'],
      ['Retention and sharing', 'Data should be retained only as needed and shared only with service providers or authorities where lawful and documented.'],
      ['Your choices', 'Users may request access, correction or deletion where applicable, subject to legal and operational retention requirements.'],
      ['Contact', 'Business contact details are pending.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    intro: 'These draft terms govern access to and use of Gimbiya Mall.',
    sections: [
      ['Accounts', 'Users must provide accurate information and keep account credentials secure.'],
      ['Marketplace conduct', 'Users must not list prohibited goods, manipulate transactions or interfere with the platform.'],
      ['Payments and fulfilment', 'Order, escrow, delivery and cancellation rules apply at the time of checkout.'],
      ['Liability', 'The draft should be completed with applicable exclusions and governing law.'],
      ['Business details', 'Legal entity, registration and governing jurisdiction are pending.'],
    ],
  },
  refund: {
    title: 'Refund Policy',
    intro: 'This draft describes general refund and cancellation principles and requires legal review.',
    sections: [
      ['Before fulfilment', 'Eligible cancellation may be requested before a seller or fulfilment process confirms the order stage.'],
      ['After fulfilment', 'Refunds depend on item condition, proof of delivery, dispute evidence and applicable policy.'],
      ['How to request', 'Contact support with the order reference and reason for review.'],
      ['Processing', 'Approved refunds should be returned through the original or a verified payment route within a stated review period.'],
      ['Exceptions', 'Non-returnable items and special conditions must be defined in the final approved policy.'],
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    intro: 'This draft explains browser storage used by Gimbiya Mall.',
    sections: [
      ['Essential storage', 'Authentication and preference data may be stored to keep sessions, carts and regional selections working.'],
      ['Analytics', 'No optional analytics cookies are described in this draft. Any future use should be disclosed before activation.'],
      ['Managing storage', 'Users may clear browser storage or block cookies; essential features may stop working.'],
      ['Consent record', 'The cookie notice records the essential-cookie choice locally on the device.'],
      ['Updates', 'The policy will be updated when optional tracking or third-party cookies are introduced.'],
    ],
  },
}

export default function Legal({ type }) {
  const page = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy
  return (
    <main className="min-h-[70vh] px-4 py-12">
      <article className="mx-auto max-w-3xl">
        <Link to="/" className="text-sm text-brass hover:underline">← Back to Gimbiya Mall</Link>
        <p className="mt-8 inline-flex rounded-full border border-warning/40 bg-warning/10 px-3 py-1 text-xs font-mono text-warning">
          Draft — for legal review
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-text-p">{page.title}</h1>
        <p className="mt-2 text-xs font-mono text-text-m">Last updated: 29 December 2026</p>
        <p className="mt-6 text-base leading-relaxed text-text-m">{page.intro}</p>
        <div className="mt-8 space-y-6">
          {page.sections.map(([heading, text]) => (
            <section key={heading}>
              <h2 className="font-display text-xl font-bold text-text-p">{heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-m">{text}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
