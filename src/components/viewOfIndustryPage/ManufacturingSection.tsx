import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, Factory, Sparkles } from 'lucide-react'

interface ManufacturingModule {
  id: string
  name: string
  title: string
  description: string
  capabilities: string[]
  image: string
}

const manufacturingModules: ManufacturingModule[] = [
  {
    id: 'purchasing-procurement',
    name: 'Purchasing & Procurement',
    title: 'Purchasing & Procurement',
    description:
      'Manage the entire process, from purchase requisitions and supplier selection to purchase order management, goods receiving, and supplier performance evaluation. The module helps businesses control purchasing activities, ensure material availability, optimize procurement costs, and maintain effective supplier relationships.',
    capabilities: [
      'Purchase requisition creation and approval workflows.',
      'Reorder Point (ROP) monitoring and replenishment alerts.',
      'Minimum Order Quantity (MOQ) management,',
      'Supplier database and supplier performance evaluation.',
    ],
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'inventory-warehouse',
    name: 'Inventory & Warehouse Management',
    title: 'Inventory & Warehouse Management',
    description:
      'Effectively manage raw materials, components, and consumables throughout the entire warehouse operation, from receiving and storage to material issuing, transferring, and production allocation. The module provides real-time inventory visibility, improves warehouse accuracy, optimizes storage utilization, and ensures material availability to support uninterrupted production operations.',
    capabilities: [
      'Multi-warehouse and multi-location management.',
      'Real-time inventory monitoring and stock visibility.',
      'Bin and storage location management.',
      'Material receiving, issuing, transferring, and adjustment.',
    ],
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'planning-scheduling',
    name: 'Planning & Scheduling',
    title: 'Planning & Scheduling',
    description:
      'Plan, coordinate, and manage manufacturing activities to ensure optimal utilization of production resources, efficient material allocation, and timely fulfillment of customer orders. The module enables manufacturers to develop realistic production plans, balance production capacity, optimize scheduling, and monitor production performance to achieve operational targets.',
    capabilities: [
      'Sales order-based production planning.',
      'Demand forecasting and production planning.',
      'Master Production Schedule management.',
      'Material Requirements Planning (MRP).',
    ],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'manufacturing-execution-system',
    name: 'Manufacturing Execution System',
    title: 'Manufacturing Execution System',
    description:
      'Monitor, control, and manage manufacturing operations in real time through mobile data collection devices. The system provides real-time visibility into production activities and performance to identify operational bottlenecks, optimize workloads, minimize downtime, and ensure manufacturing activities are carried out operational targets.',
    capabilities: [
      'Work order execution management.',
      'Real-time production data collection and monitoring.',
      'Operator and manpower performance monitoring.',
      'Machine and equipment utilization monitoring.',
    ],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'quality-management-inspection',
    name: 'Quality Management & Inspection',
    title: 'Quality Management & Inspection',
    description:
      'Establish systematic quality management and control throughout the entire manufacturing process, from incoming raw material inspection and in-process quality checks to final product inspection and release. The module enables manufacturers to define quality standards, monitor product quality, identify and prevent defects, and ensure products meet customer requirements, internal specifications, and applicable regulatory standards.',
    capabilities: [
      'Incoming Quality Control (IQC).',
      'In-Process Quality Control (IPQC).',
      'Quality Assurance Inspection (QAI).',
      'Final Quality Control (FQC).',
    ],
    image:
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'finished-goods-sales',
    name: 'Finished Goods & Sales',
    title: 'Finished Goods & Sales',
    description:
      'Manage finished products throughout the entire fulfillment process, from production completion and quality approval to warehouse receiving, inventory storage, customer order allocation, picking, packing, and shipment. The module provides real-time visibility of finished goods inventory management and ensures accurate and timely product delivery to customers.',
    capabilities: [
      'Finished goods receiving from production.',
      'Finished goods inventory monitoring and control.',
      'Warehouse bin and storage location management.',
      'Barcode and QR code identification and scanning.',
    ],
    image:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'costing-budgeting-financial',
    name: 'Costing, Budgeting & Financial',
    title: 'Costing, Budgeting & Financial',
    description:
      'Integrate manufacturing operations with costing, budgeting, and financial management to gain accurate visibility into production costs, control operational expenses, and improve overall business profitability. Monitor manufacturing costs, manage budgets, analyze financial performance, and make informed decisions using reliable, real-time financial data and automated reporting.',
    capabilities: [
      'Standard and actual product costing.',
      'Raw material cost calculation and tracking.',
      'Direct labor cost management.',
      'Manufacturing overhead allocation.',
    ],
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
  },
]
import overviewManuFacturing from '@/assets/components/industryPage/More/Manufacturing.png'
export default function ManufacturingSection() {
  const [activeId, setActiveId] = useState(manufacturingModules[0].id)
  const activeModule =
    manufacturingModules.find((m) => m.id === activeId) ?? manufacturingModules[0]

  return (
    <section
      id="manufacturing"
      className="section-padding bg-background scroll-mt-20 overflow-visible"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          {/* Pill Badge */}
          <div className="tag-badge mb-3">
            <Factory size={13} className="text-lnt-blue" />
            <span>MANUFACTURING ENTERPRISE SUITE</span>
          </div>

          {/* Tiêu đề H2 chuẩn mực */}
          <h2 className="heading-section">Manufacturing ERP</h2>

          {/* Subtitle */}
          <p className="text-lead font-medium text-lnt-blue mt-2">
            Integrate Processes. Optimize Performance. Empower Manufacturing Excellence.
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
              // src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80"
              src={overviewManuFacturing}
              alt="Manufacturing ERP Smart Factory Operation"
              className="w-full h-full object-center lg:object-right transition-transform duration-1000 ease-out group-hover:scale-105"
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
                  &ldquo;Our integrated Manufacturing ERP solution is designed to manage, monitor, and control business processes and manufacturing operations, providing real-time visibility, accurate information, and seamless coordination across the entire organization.&rdquo;
                </p>
              </div>

              {/* Explanation Paragraph */}
              <p className="text-standard text-body-muted pl-1">
                It helps manufacturers streamline workflows, optimize resource utilization, minimize production costs, and improve overall operational efficiency. By digitalizing business processes and establishing effective operational controls, businesses can make informed decisions based on reliable data, enhance productivity, and achieve sustainable business growth.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          TABBED MODULE SHOWCASE (BRIGHT TEAL-BLUE + MONITOR MOCKUP)
      ========================================================================= */}
      <div className="relative mt-14 w-full overflow-hidden bg-gradient-to-br from-[#0f5b7d] via-[#147299] to-[#1b86b0] py-14 sm:py-16 lg:py-20">
        {/* Subtle bright optical glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-cyan-300/15 blur-3xl" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Sidebar Tabs (sát vách trái) */}
            <div className="lg:col-span-3 xl:col-span-2 flex flex-col justify-center space-y-1.5">
              {manufacturingModules.map((mod) => {
                const isActive = mod.id === activeModule.id
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveId(mod.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-background text-lnt-navy shadow-lg ring-1 ring-white/20'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{mod.name}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-lnt-cyan shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Right White Content Card (phình to đầy bề ngang) */}
            <div className="lg:col-span-9 xl:col-span-10 rounded-3xl bg-background p-6 sm:p-8 lg:p-10 xl:p-12 shadow-2xl ring-1 ring-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Middle Content */}
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-lnt-blue/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-lnt-blue">
                  <span>Module Overview</span>
                </div>

                <h3 className="text-2xl sm:text-[26px] xl:text-3xl font-bold text-title tracking-tight leading-snug">
                  {activeModule.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-body-muted leading-relaxed">
                  {activeModule.description}
                </p>

                {/* Key Benefits / Capabilities: 2x2 grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {activeModule.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-2 rounded-xl border border-slate-200/90 bg-surface px-3 py-2.5 text-xs font-medium text-title leading-snug"
                    >
                      <CheckCircle2 size={14} className="text-lnt-blue shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href="/#contact"
                    className="btn-brand-primary group inline-flex items-center gap-2"
                  >
                    <span>Request Demo</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>

              {/* Right Image (khung máy tính bàn / laptop mockup) */}
              <div className="lg:col-span-6">
                <div className="mx-auto w-full">
                  {/* Monitor / Screen Bezel */}
                  <div className="relative rounded-t-2xl bg-slate-900 p-2.5 sm:p-3.5 shadow-2xl ring-1 ring-slate-800">
                    {/* Webcam dot */}
                    <div className="mx-auto mb-2 h-1.5 w-1.5 rounded-full bg-slate-700" />
                    <div className="overflow-hidden rounded-lg bg-white">
                      <img
                        src={activeModule.image}
                        alt={activeModule.title}
                        className="w-full h-[240px] sm:h-[300px] lg:h-[370px] xl:h-[420px] object-cover"
                      />
                    </div>
                  </div>
                  {/* Metallic Base / Stand */}
                  <div className="relative -mx-2 sm:-mx-3 h-3 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-md">
                    <div className="mx-auto h-1 w-16 sm:w-20 rounded-b-md bg-slate-400/80" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
