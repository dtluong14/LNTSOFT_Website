import React from 'react'
import { CheckCircle2, Landmark } from 'lucide-react'

interface FinTechSolutionItem {
  id: string
  title: string
  paragraphs: string[]
  bullets: string[]
  image: string
  alt: string
}

const fintechSolutions: FinTechSolutionItem[] = [
  {
    id: 'banking-solutions',
    title: 'Banking Solutions',
    paragraphs: [
      'Empower financial institutions with integrated banking applications designed to automate core business workflows, streamline financial transactions, and improve service delivery. Our solutions support operational efficiency, seamless third-party integration, and secure digital banking experiences.',
    ],
    bullets: [
      'Internet Banking Solution',
      'Integrated EPF/ETF Settlement Solution (ESS)',
      'Utility Bill Collection and Vendor Integration Solution(UBPS)',
    ],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Banking Solutions',
  },
  {
    id: 'insurance-applications',
    title: 'Insurance Applications',
    paragraphs: [
      'Enable insurance organizations to digitize and streamline the entire insurance lifecycle, from underwriting and policy servicing to claims management and business performance monitoring.',
      'Our integrated applications support Life, General, and Takaful insurance operations, helping insurers improve process visibility, accelerate turnaround times, and strengthen customer and distribution channel engagement.',
    ],
    bullets: [
      'Underwriting and Servicing Process Management (MUW)',
      'Customer and Assessor Mobile Apps',
      'Master Communicator',
      'New Business Heartbeat Tracker',
    ],
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    alt: 'Insurance Applications',
  },
  {
    id: 'wealth-management',
    title: 'Wealth Management',
    paragraphs: [
      'Support wealth management organizations with integrated digital platforms that simplify customer acquisition, accelerate onboarding, and enhance portfolio and transaction management.',
      'Our solutions help financial institutions deliver seamless digital wealth management experiences through automated workflows, integrated customer platforms, and centralized business management capabilities.',
    ],
    bullets: [
      'Wealth Management Products',
      'Wealth Digital Customer Onboarding Workflow',
      'eKYC and Video Verification Workflow',
      'Customer Portfolio & Transaction Management Module',
    ],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Wealth Management',
  },
]

export default function FinTechFeatureHighlight() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-8">
     

      {/* 3 Solution Cards */}
      <div className="space-y-6">
        {fintechSolutions.map((item, idx) => {
          const isReversed = idx % 2 === 1
          return (
            <div
              key={item.id}
              className="rounded-3xl border border-slate-200/90 bg-surface p-6 sm:p-8 lg:p-10 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Text Content */}
                <div
                  className={`lg:col-span-6 space-y-4 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <h4 className="text-xl sm:text-2xl font-bold text-title tracking-tight leading-snug">
                    {item.title}
                  </h4>

                  <div className="space-y-3">
                    {item.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-[15px] text-body-muted leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-title font-medium"
                      >
                        <CheckCircle2
                          size={17}
                          className="text-lnt-blue shrink-0 mt-0.5"
                        />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-background p-2 shadow-sm">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-[250px] sm:h-[300px] lg:h-[340px] object-cover rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
