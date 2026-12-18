import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  Shirt,
  X,
} from 'lucide-react'
import ApparelArchitectureSuite from '../viewOfHomePage/Industry/ApparelArchitectureSuite'
import ExploreKeyCapabilities from './ExploreKeyCapabilities'
import smartWarehouseBanner from '../../assets/components/industryPage/Smart_Warehouse/banner.png'
import fxproAiBanner from '../../assets/components/industryPage/AI_SUITE/banner.jpg'
import aiInsightBanner from '../../assets/components/industryPage/AI_INSIGHT/banner1.png'
import smartPlannerBanner from '../../assets/components/industryPage/Smart_Planner/banner.png'
import smartQMSBanner from '../../assets/components/industryPage/Smart_QMS/banner.png'
import smartFactoryBanner from '../../assets/components/industryPage/Smart_Factory/banner.png'
import worknoteBanner from '../../assets/components/industryPage/Worknote/banner.png'
import garmentWashingCta from '../../assets/components/industryPage/More/Garment.png'
import apparelImage from '@/assets/components/industryPage/More/ApparelERP.png'

export default function ApparelSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  // 7 Điểm chạm công nghệ cốt lõi - Tối giản chữ, tôn vinh hình ảnh banner thực tế của từng trang con
  const highlights = [
    
    {
      id: 'smart-planner',
      name: 'SMART PLANNER',
      subtitle: 'Production Scheduling & Capacity',
      slug: '/industry/smart-planner',
      image: smartPlannerBanner,
      available: true,
    },
    {
      id: 'ai-suite',
      name: 'AI SUITE',
      subtitle: 'Intelligent Order Automation',
      slug: '/industry/ai-suite',
      image: fxproAiBanner,
      available: true,
    },
    {
      id: 'smart-warehouse',
      name: 'SMART WAREHOUSE',
      subtitle: 'Mobile Inventory & Warehouse Control',
      slug: '/industry/smart-warehouse',
      // TODO: Thay bằng ảnh banner riêng của Smart Warehouse
      image: smartWarehouseBanner,
      available: true,
    },
    {
      id: 'smart-factory',
      name: 'SMART FACTORY',
      subtitle: 'Sewing Workstations & Live MES',
      slug: '/industry/smart-factory',
      image: smartFactoryBanner,
      available: true,
    },
    {
      id: 'smart-qms',
      name: 'SMART QMS',
      subtitle: 'Quality Assurance & Defect Analytics',
      slug: '/industry/smart-qms',
      image: smartQMSBanner,
      available: true,
    },
    {
      id: 'ai-insight',
      name: 'AI INSIGHT',
      subtitle: 'Executive Analytics & Intelligence',
      slug: '/industry/ai-insight',
      // image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
      image: aiInsightBanner,
      available: true,
    },
    {
      id: 'worknote',
      name: 'WORKNOTE',
      subtitle: 'Digital Floor Collaboration & Task Tracking',
      slug: '/industry/worknote',
      image: worknoteBanner,
      available: true,
    },
    
    
  ]

  // 4 Chỉ số cải tiến thực tiễn ban đầu (Độ dài chữ cân đối, không bị lệch hàng)
  const impactValues = [
    {
      title: 'Improved Operational Efficiency',
      dotColor: 'bg-lnt-blue shadow-[0_0_8px_rgba(8,123,193,0.5)]',
    },
    {
      title: 'Reduced Material Wastage',
      dotColor: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]',
    },
    {
      title: 'End-to-End Order Traceability',
      dotColor: 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]',
    },
    {
      title: 'On-Time Delivery Performance',
      dotColor: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]',
    },
  ]

  return (
    <section id="apparel" className="section-padding bg-surface scroll-mt-20 overflow-visible">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-10">
        
        <div className="mb-8 sm:mb-10">
          {/* Pill Badge */}
          <div className="tag-badge mb-3">
            <Shirt size={13} className="text-lnt-blue" />
            <span>FASHION & APPAREL ENTERPRISE SUITE</span>
          </div>

          {/* Tiêu đề H2 chuẩn mực */}
          <h2 className="heading-section">
            Apparel ERP & MES Solution
          </h2>

          {/* Subtitle */}
          <p className="text-lead font-medium text-lnt-blue mt-2">
            Modern, Customizable ERP Software for Your Entire Apparel Business Ecosystem
          </p>
        </div>

        {/* =========================================================================
            PHONG CÁCH 2: THE OVERLAPPING GLASS STAGE
        ========================================================================= */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-900 group">
          
          {/* Quầng sáng quang học mềm mại phía sau khung */}
          <div className="pointer-events-none absolute -top-16 -right-16 h-80 w-80 rounded-full bg-gradient-to-tr from-lnt-cyan/20 via-lnt-blue/10 to-transparent blur-3xl z-10" />

          {/* 1. KHUNG ẢNH TOÀN CẢNH NỀN RỘNG (WIDE HORIZON IMAGE) */}
          <div className="relative w-full h-[460px] sm:h-[500px] lg:h-[540px] overflow-hidden">
            <img
              // src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80"
              src={apparelImage}
              alt="FXPRO Apparel ERP & MES Smart Factory Operation"
              className="w-full h-full object-center lg:object-right transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            {/* Gradient phủ nhẹ để hòa sắc tự nhiên và tạo độ tương phản */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-slate-950/50 lg:via-slate-950/10 lg:to-transparent pointer-events-none" />
          </div>

          {/* 2. THẺ KÍNH MỜ NỔI (FLOATING FROSTED GLASS OVERLAY CARD) */}
          <div className="relative p-6 sm:p-8 lg:p-0 lg:absolute lg:inset-y-8 lg:left-8 lg:max-w-[560px] xl:max-w-[620px] z-20 flex items-center">
            <div className="w-full rounded-2xl sm:rounded-3xl bg-background/95 lg:bg-background/90 backdrop-blur-xl border border-white/95 shadow-2xl p-6 sm:p-8 lg:p-9 space-y-4 ring-1 ring-slate-900/5">
              
              {/* OVERVIEW Badge (Capsule Pill đỏ Ruby tinh tế) */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold uppercase tracking-wider shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <Sparkles size={13} className="text-rose-500" />
                <span>OVERVIEW</span>
              </div>

              {/* Lead Quote */}
              <div className="relative border-l-3 border-lnt-blue pl-4 sm:pl-5 py-1">
                <p className="text-sm sm:text-base font-bold italic text-title leading-relaxed">
                  "FXPRO Product Suite is an integrated, AI-powered, end-to-end Apparel ERP & MES solution designed to digitalize, streamline, and optimize the business operations, supply chain activities, and factory-floor execution within one unified platform."
                </p>
              </div>

              {/* Explanation Paragraph */}
              <p className="text-standard text-body-muted pl-1">
                Leveraging advanced technologies, intelligent automation, and real-time operational intelligence, FXPRO empowers apparel manufacturers to achieve greater operational efficiency, enhance production performance, improve end-to-end visibility, and accelerate data-driven decision-making.
              </p>

            </div>
          </div>

        </div>

        {/* =========================================================================
            TẦNG 2: 4 THẺ DATA TRẢI DÀI FULL-WIDTH
        ========================================================================= */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs sm:text-sm font-bold text-lnt-navy flex items-center gap-2">
              <TrendingUp size={16} className="text-lnt-blue" />
              <span>Drive Measurable Business Improvements</span>
            </div>
            <span className="text-xs text-body-muted font-medium hidden sm:inline">
              Operational KPIs
            </span>
          </div>

          {/* 4 Thẻ cải tiến */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {impactValues.map((item, idx) => (
              <div
                key={idx}
                className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-background/90 hover:bg-background border border-slate-200/70 hover:border-lnt-blue/40 hover:shadow-xs transition-all duration-300"
              >
                <span className={`w-2 h-2 rounded-full ${item.dotColor} shrink-0 group-hover:scale-125 transition-transform`} />
                <span className="text-xs font-bold text-title group-hover:text-lnt-navy transition-colors whitespace-nowrap">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            EXPLORE KEY CAPABILITIES: Khung tương tác 8 Capabilities (Bento Stage)
        ========================================================================= */}
        <div className="mt-12">
          <ExploreKeyCapabilities />
        </div>

      </div>

      {/* =========================================================================
          APPLICATION MODULES STAGE: DẢI NỀN XANH CÔNG NGHỆ CAO
      ========================================================================= */}
      <div className="w-full bg-suite-bg pt-12 pb-14 shadow-inner overflow-hidden relative">
        
        {/* Header Application Modules trên nền xanh */}
        <div className="text-center max-w-3xl mx-auto px-4 mb-4">
          <h3 className="heading-section text-white">
            Application Modules
          </h3>
          <p className="text-lead text-white/90 mt-1.5">
            Interactive multi-tier architecture spanning 22 specialized apparel manufacturing modules.
          </p>
        </div>

        {/* Sơ đồ 3D Oval 22 Modules */}
        <ApparelArchitectureSuite />

        {/* =========================================================================
            7 CỔNG GIẢI PHÁP ĐỒNG BỘ HERO (MINI-HERO SOLUTION PORTALS)
        ========================================================================= */}
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 mt-2 sm:mt-4 relative z-10">
          
          <div className="flex items-center justify-between gap-3 mb-3.5 px-1">
            <h4 className="heading-card text-white">
              Specialized Applications
            </h4>
            <span className="text-xs text-white/80 hidden sm:inline font-medium">
              Click to view full suite hero
            </span>
          </div>

          {/* Grid Thẻ Mini-Hero Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 xl:gap-3.5">
            {highlights.map((item) => (
              <Link
                key={item.id}
                to={item.slug}
                className="relative overflow-hidden rounded-2xl bg-slate-900 border border-white/20 hover:border-white shadow-lg hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer transition-all duration-500 flex flex-col justify-between p-3 select-none h-[180px] sm:h-[195px] lg:h-[215px] group"
              >
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                </div>

                <div className="relative z-10 flex justify-end">
                  <div className="w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 bg-black/30 backdrop-blur-md border-white/30 text-white group-hover:bg-background group-hover:text-lnt-blue group-hover:scale-110 shadow-sm">
                    <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <div className="relative z-10">
                  <h4 className="text-xs xl:text-[13px] 2xl:text-sm font-bold text-white uppercase whitespace-nowrap group-hover:text-sky-200 transition-colors">
                    {item.name}
                  </h4>
                </div>
              </Link>
            ))}
          </div>

          {/* Dải CTA chân nền xanh */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                aria-label="Open Garment Washing & Laundry Management Software Solution"
                className="group relative inline-flex items-center transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:drop-shadow-[0_12px_24px_rgba(56,189,248,0.45)] active:scale-[0.98] cursor-pointer"
              >
                <img
                  src={garmentWashingCta}
                  alt="Garment Washing & Laundry Management Software Solution"
                  className="w-full max-w-[320px] sm:max-w-[520px] h-auto object-contain transition-all duration-300 group-hover:brightness-105"
                />
                <span className="pointer-events-none absolute -bottom-1.5 right-4 inline-flex items-center gap-1 rounded-full bg-lnt-navy/90 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-md ring-1 ring-white/25 transition-all duration-300 group-hover:bg-lnt-blue group-hover:translate-x-0.5">
                  <span>View Details</span>
                  <ArrowUpRight size={10} />
                </span>
              </button>

              
            </div>
            <div className='flex flex-col items-center gap-4'>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/95">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399] shrink-0" />
                <span>Ready to transform your garment manufacturing operations with FXPRO?</span>
              </div>
              <Link
              to="/#contact"
              className="btn-brand-primary group w-full sm:w-auto bg-lnt-navy hover:bg-lnt-blue-dark border border-white/20 shadow-xl shrink-0"
            >
              <span>Request Apparel Case Study</span>
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            </div>
            
          </div>

        </div>

      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base sm:text-lg font-bold text-lnt-navy">
                Garment Washing & Laundry Management Software Solution
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="py-8 text-center text-sm text-slate-500">
              Content of Popup will be update later
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
