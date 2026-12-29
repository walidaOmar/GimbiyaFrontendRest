import { ChevronDown, Mail } from 'lucide-react'

const FAQS = [
  ['How do payments work?', 'Orders use escrow and are held until delivery is confirmed through the applicable OTP workflow.'],
  ['How are orders delivered?', 'Eligible items are grouped and assigned to the relevant fulfilment and rider process. Delivery details appear in order status.'],
  ['Can I cancel an order or request a refund?', 'Cancellation and refund eligibility depend on the order stage and the draft refund policy. Contact support before taking action.'],
  ['How do I create a merchant account?', 'Shoppers can self-register. Merchants, riders, affiliates and staff accounts are provisioned or invited by Gimbiya.'],
]

export function FAQ() {
  return (
    <section id="faq" className="border-t border-border px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <p className="section-label mb-2">Help</p>
        <h2 className="font-display text-3xl font-bold text-text-p">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {FAQS.map(([question, answer]) => (
            <details key={question} className="group rounded-card border border-border bg-surface p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-text-p focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass">
                {question}<ChevronDown className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-text-m">{answer}</p>
            </details>
          ))}
        </div>
        <div id="faq-contact" className="mt-8 rounded-card border border-brass/30 bg-surface p-5">
          <h3 className="font-display text-lg font-bold text-text-p">Still need help?</h3>
          <p className="mt-2 text-sm text-text-m">Use the support channel after the business contact details are configured.</p>
          <button type="button" className="btn btn-secondary mt-4" onClick={() => document.getElementById('faq')?.scrollIntoView({ block: 'start' })}>
            <Mail className="w-4 h-4" />Contact support
          </button>
        </div>
      </div>
    </section>
  )
}
