import React from 'react'
import { Link } from 'react-router-dom'
import {
  Landmark,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react'
import FinTechArchitectureSuite from '../viewOfHomePage/Industry/FinTechArchitectureSuite'
import FinTechFeatureHighlight from './FinTechFeatureHighlight'

export default function FinTechSection() {
  const metrics = [
    { value: '< 1.2s', label: 'API Settlement' },
    { value: '99.98%', label: 'Recon Match Rate' },
    { value: 'ISO 20022', label: 'Banking Compliance' },
  ]

  const bulletPoints = [
    'Cloud-native Open Banking Gateway connecting seamlessly to corporate banking APIs & global payment networks.',
    'Real-time multi-bank automated transaction reconciliation with AI-powered invoice-matching ledger.',
    'High-throughput treasury microservices engineered for automated batch payroll, B2B payouts, and predictive cashflow.',
  ]

  return (
    <section id="fintech" className=" bg-background scroll-mt-20">
      {/* FinTech Interactive Platform Suite */}
      <div className="w-full">
        <FinTechArchitectureSuite />
        <FinTechFeatureHighlight />
      </div>

      {/* Section Footer: Checklist & CTA */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 rounded-2xl ">
          {/* <div className="space-y-2">
            {bulletPoints.map((point, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-body font-medium">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div> */}
          <div></div>

          <Link
            to="/#contact"
            className="btn-brand-primary shrink-0 px-6 py-3 text-xs sm:text-sm"
          >
            <span>Request FinTech Platform Demo</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

