import React from 'react'
import { Landmark, Sparkles } from 'lucide-react'

export default function FinTechArchitectureSuite() {
  return (
    <section
      id="fintech-architecture"
      className="section-padding bg-background scroll-mt-20 overflow-visible"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          {/* Pill Badge */}
          <div className="tag-badge mb-3">
            <Landmark size={13} className="text-lnt-blue" />
            <span>FINTECH &amp; DIGITAL BANKING SUITE</span>
          </div>

          {/* Tiêu đề H2 chuẩn mực */}
          <h2 className="heading-section">FinTech Solutions</h2>

          {/* Subtitle */}
          <p className="text-lead font-medium text-lnt-blue mt-2">
            Connect. Automate. Optimize. Empower Financial Growth.
          </p>
        </div>

        {/* =========================================================================
            THE OVERLAPPING GLASS STAGE
        ========================================================================= */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-900 group">
          {/* Quầng sáng quang học mềm mại phía sau khung */}
          <div className="pointer-events-none absolute -top-16 -right-16 h-80 w-80 rounded-full bg-gradient-to-tr from-lnt-cyan/20 via-lnt-blue/10 to-transparent blur-3xl z-10" />

          {/* 1. KHUNG ẢNH TOÀN CẢNH NỀN RỘNG (WIDE HORIZON IMAGE) */}
          <div className="relative w-full h-[460px] sm:h-[500px] lg:h-[540px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=80"
              alt="FinTech Architecture & Digital Banking Platform"
              className="w-full h-full object-cover object-center lg:object-right transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            {/* Gradient phủ nhẹ để hòa sắc tự nhiên và tạo độ tương phản */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-slate-950/50 lg:via-slate-950/10 lg:to-transparent pointer-events-none" />
          </div>

          {/* 2. THẺ KÍNH MỜ NỔI (FLOATING FROSTED GLASS OVERLAY CARD) */}
          <div className="relative p-6 sm:p-8 lg:p-0 lg:absolute lg:inset-y-8 lg:left-8 lg:max-w-[560px] xl:max-w-[620px] z-20 flex items-center">
            <div className="w-full rounded-2xl sm:rounded-3xl bg-background/95 lg:bg-background/90 backdrop-blur-xl border border-white/95 shadow-2xl p-6 sm:p-8 lg:p-9 space-y-4 ring-1 ring-slate-900/5">
              {/* OVERVIEW Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold uppercase tracking-wider shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <Sparkles size={13} className="text-rose-500" />
                <span>OVERVIEW</span>
              </div>

              {/* Lead Quote */}
              <div className="relative border-l-3 border-lnt-blue pl-4 sm:pl-5 py-1">
                <p className="text-sm sm:text-base font-bold italic text-title leading-relaxed">
                  &ldquo;Our FinTech Application Implementation and Integration Services provide comprehensive IT consulting, solution customization, system integration, and end-to-end implementation services to organizations across the financial services industry.&rdquo;
                </p>
              </div>

              {/* Explanation Paragraph */}
              <p className="text-standard text-body-muted pl-1">
                Working closely with our clients and established FinTech solution provider partners, we understand business requirements, assess existing systems and business processes, and deliver tailored technology solutions that streamline workflows, automate operational processes, and enhance service delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
