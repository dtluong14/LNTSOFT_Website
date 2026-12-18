import React, {useState, useRef, useEffect} from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ClipboardCheck,
  Cloud,
  Code2,
  Handshake,
  Lightbulb,
  Server,
  Settings,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Layers,
BarChart3,
GraduationCap,
} from 'lucide-react'
import servc1 from '@/assets/components/servicePage/1.jpeg'
import servc2 from '@/assets/components/servicePage/2.jpeg'
import servc3 from '@/assets/components/servicePage/3.jpeg'
import servc4 from '@/assets/components/servicePage/4.jpeg'
import servc5 from '@/assets/components/servicePage/5.jpeg'
import servc6 from '@/assets/components/servicePage/6.jpeg'
import servc7 from '@/assets/components/servicePage/6.jpeg'
import servc8 from '@/assets/components/servicePage/6.jpeg'
import servc9 from '@/assets/components/servicePage/6.jpeg'
const pillars = [
  {
    number: '01',
    title: 'IT Consulting & Business Advisory',
    description:
      'Understand your business. Identify opportunities. Plan the right technology strategy.',
    badgeBg: 'bg-lnt-blue',
    borderAccent: 'border-lnt-blue/35',
    btnAccent: 'border-lnt-blue/45 text-lnt-blue hover:bg-lnt-blue hover:text-white',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '02',
    title: 'Enterprise Software & Technology Solutions',
    description:
      'Deliver integrated, scalable, and customized technology solutions for your business.',
    badgeBg: 'bg-emerald-600',
    borderAccent: 'border-emerald-500/35',
    btnAccent: 'border-emerald-600/45 text-emerald-700 hover:bg-emerald-600 hover:text-white',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '03',
    title: 'Implementation, Training & Continuous Support',
    description:
      'Ensuring successful deployment, quality assurance, user adoption, maintenance, and long-term system performance.',
    badgeBg: 'bg-indigo-600',
    borderAccent: 'border-indigo-500/35',
    btnAccent: 'border-indigo-600/45 text-indigo-700 hover:bg-indigo-600 hover:text-white',
    image:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80',
  },
]

export interface CoreServiceItem {
  number: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  title: string
  headline: string
  summary: string
  bullets: string[]
  image: string
}
export const coreServices: CoreServiceItem[] = [
  {
    number: '01',
    icon: Users,
    title: 'IT Consulting & Digital Transformation',
    headline: 'Transform Your Business with the Right Technology Strategy.',
    summary:
      'LNTSOFT provides professional IT consulting and digital transformation services to help organizations evaluate their existing technology environments, identify opportunities for improvement, and develop effective IT strategies aligned with their business objectives. Our consultants work closely with management teams to understand business challenges, operational requirements, and technology expectations before recommending suitable solutions. By aligning technology initiatives with business priorities, we help organizations make informed decisions, optimize IT investments, and drive sustainable business growth.',
    bullets: [
      'IT Strategy Development & Technology Advisory',
      'Digital Transformation Strategy & Roadmap',
      'IT Infrastructure & Existing System Assessment',
      'Enterprise Software Selection & Recommendations',
      'Improve operational efficiency and productivity',
    ],
    image: `${servc1}`
      // 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '02',
    icon: Settings,
    title: 'Business Process Analysis & Optimization',
    headline: 'Understand Your Business. Optimize Your Processes. Improve Performance.',
    summary:
      'LNTSOFT provides comprehensive Business Process Analysis (BPA) services to evaluate existing workflows, identify operational inefficiencies, and uncover opportunities for process improvement and automation. Our consultants analyze current business practices, departmental interactions, information flows, and management requirements to develop practical recommendations that streamline operations, optimize workflows, and enhance overall organizational performance.',
    bullets: [
      'Current Business Process Assessment (AS-IS)',
      'Future Business Process Design (TO-BE)',
      'Business Workflow Analysis & Documentation',
      'Reduce manual work and operational errors',
      'Prepare the organization for successful system implementation',
    ],
    image: `${servc2}`
      // 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '03',
    icon: ClipboardCheck,
    title: 'Feasibility Studies & IT Requirements Assessment',
    headline: 'Make the Right Technology Investment with Confidence.',
    summary:
      'Before investing in a new IT system or digital transformation initiative, organizations need a clear understanding of its feasibility, requirements, expected benefits, and potential challenges. LNTSOFT provides feasibility studies and IT requirements assessment services to help organizations evaluate proposed technology investments and establish a solid foundation for successful implementation. By assessing business needs, technical capabilities, operational readiness, financial considerations, and implementation requirements, we help businesses make informed decisions and identify the most suitable solutions to achieve their objectives.',
    bullets: [
      'Business Requirements Gathering & Analysis',
      'Technical & Operational Feasibility Assessment',
      'Existing System & Infrastructure Assessment',
      'Software Solution Evaluation & Comparison',
      'Evaluate expected costs and potential benefits',
    ],
    image: `${servc3}`
      // 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '04',
    icon: Server,
    title: 'System Implementation & Maintenance',
    headline: 'Delivering Successful Implementations. Ensuring Long-Term System Performance.',
    summary:
      'LNTSOFT provides comprehensive system implementation and maintenance services to help organizations successfully deploy, operate, and continuously improve their enterprise software solutions. From initial system configuration and deployment to user training, technical assistance, and ongoing maintenance, our team works closely with clients to ensure their business systems operate reliably, efficiently, and effectively.',
    bullets: [
      'System Configuration, Customization & Data Migration',
      'User Acceptance Testing (UAT) & Go-Live Support',
      'System Documentation & Operational Handover',
      'Software Maintenance, Upgrades & Preventive Care',
      'System Performance Monitoring & Continuous Improvement',
    ],
    image: `${servc4}`
      // 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '05',
    icon: Code2,
    title: 'Custom Software Development',
    headline: 'Software Solutions Designed Around Your Business.',
    summary:
      'Every organization has unique operational requirements that may not be fully addressed by standard software applications. LNTSOFT provides custom software development services to design and develop business applications tailored to specific organizational needs, workflows, and operational objectives. By combining business understanding, technical expertise, and modern development practices, we deliver practical, scalable, and user-friendly software solutions that help businesses improve efficiency and achieve their goals.',
    bullets: [
      'Custom Enterprise & Web Application Development',
      'Mobile Application Development',
      'Business Workflow Automation & API Development',
      'Legacy Application Modernization & Enhancement',
      'Build scalable solutions for future growth',
    ],
    image: `${servc5}`
      // 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '06',
    icon: Cloud,
    title: 'Cloud Computing & SaaS Solutions',
    headline: 'Enabling Business Agility Through Cloud Technology & Software as a Service.',
    summary:
      'LNTSOFT helps organizations embrace cloud technologies and Software as a Service (SaaS) solutions to enhance accessibility, scalability, flexibility, and operational efficiency. By adopting suitable cloud-based platforms and enterprise software services, businesses can simplify IT management, reduce infrastructure complexity, and enjoy seamless access to business applications and information.',
    bullets: [
      'Cloud Strategy, Migration & Modernization',
      'Cloud Infrastructure & Environment Management',
      'Cloud Security, Backup & Disaster Recovery',
      'SaaS Implementation, Configuration & License Management',
      'Support business expansion and digital transformation',
    ],
    image: `${servc6}`
      // 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '07',
    icon: Layers,
    title: 'System Integration & Business Automation',
    headline: 'Connect Your Systems. Automate Your Operations. Unlock Business Efficiency.',
    summary:
      'Businesses often operate multiple software applications across different departments, resulting in disconnected information and unnecessary manual activities. We provide system integration and business automation services to connect applications, streamline information exchange, and enhance coordination across business operations.',
    bullets: [
      'Enterprise & Third-Party Software Integration',
      'API Development, Data Exchange & Synchronization',
      'Business Workflow Automation & RPA',
      'Eliminate repetitive manual data entry',
      'Improve data accuracy and cross-department efficiency',
    ],
    image: 
      // `${servc7}`
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '08',
    icon: BarChart3,
    title: 'Business Intelligence & Data Analytics',
    headline: 'Turn Business Data into Meaningful Insights and Better Decisions.',
    summary:
      'Business data is one of the most valuable resources for any organization. However, having data alone is not enough. Businesses need effective tools and analytical capabilities to transform information into meaningful insights that support better decision-making. LNTSOFT provides Business Intelligence (BI) and Data Analytics services to help organizations consolidate business information, monitor operational performance, and make informed management decisions. Through interactive dashboards, comprehensive reports, and key performance indicators (KPIs), we empower management teams with timely, relevant, and actionable insights to improve business visibility and performance.',
    bullets: [
      'Business Intelligence (BI) & MIS Solutions',
      'Management Dashboards & KPI Monitoring',
      'Data Consolidation, Visualization & Reporting',
      'Decision Support AI Solutions',
      'Make data-driven business decisions in real time',
    ],
    image: 
      // `${servc8}`
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: '09',
    icon: GraduationCap,
    title: 'Training & ERP Awareness Programs',
    headline: 'Empower Your People to Embrace Digital Transformation.',
    summary:
      'Technology investments deliver their full value only when people understand, embrace, and effectively use the systems introduced into their daily operations. LNTSOFT provides customized corporate training and ERP awareness programs designed to prepare organizations for digital transformation and successful enterprise system adoption. We tailor our training programs to different audiences, from business owners and senior management to departmental managers and operational users, ensuring that each group develops the knowledge and skills needed to maximize the value of technology in their daily work.',
    bullets: [
      'ERP Awareness & Digital Transformation Workshops',
      'Business Process Digitalization Workshops',
      'Train-the-Trainer & Practical System Usage Programs',
      'Post-Implementation Training & Competency Certification',
      'Reduce resistance and maximize software ROI',
    ],
    image: 
      // `${servc9}`
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
  },
]
const whyChooseItems = [
  {
    icon: Handshake,
    title: 'Business First',
    description: 'Understand before recommending.',
  },
  {
    icon: Lightbulb,
    title: 'Industry Expertise',
    description: 'Practical business knowledge.',
  },
  {
    icon: Target,
    title: 'Tailored Solutions',
    description: 'Technology suited to your needs.',
  },
  {
    icon: ShieldCheck,
    title: 'Long-term Partnership',
    description: 'Support beyond implementation.',
  },
]

export default function ServicesPage() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0)
const [isDetailVisible, setIsDetailVisible] = useState(true)
const switchTimerRef = useRef<number | null>(null)

const handleSelectService = (nextIndex: number) => {
  const total = coreServices.length
  const wrappedIndex = ((nextIndex % total) + total) % total

  if (wrappedIndex === activeServiceIndex && isDetailVisible) return

  setIsDetailVisible(false)

  if (switchTimerRef.current) {
    window.clearTimeout(switchTimerRef.current)
  }

  switchTimerRef.current = window.setTimeout(() => {
    setActiveServiceIndex(wrappedIndex)
    setIsDetailVisible(true)
  }, 160) // Khoảng nghỉ ẩn hẳn trước khi hiện mục mới
}

useEffect(() => {
  return () => {
    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current)
    }
  }
}, [])
  return (
    <div className="bg-background">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden bg-lnt-navy text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80"
          alt="LNTSOFT Services"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-lnt-navy via-lnt-navy/90 to-lnt-blue/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-lnt-blue/25 border border-lnt-cyan/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-lnt-cyan">
              <span>OUR SERVICES</span>
            </div>

            <h1 className="heading-hero text-white">
              Empowering Businesses Through{' '}
              <span className="text-lnt-cyan">Technology &amp; Innovation</span>
            </h1>

            <p className="text-lead text-slate-200">
              From business consulting to enterprise software solutions and continuous
              support, we help businesses transform, optimize, and grow.
            </p>

            <div className="pt-2">
              <a
                href="#pillars"
                className="btn-brand-primary group inline-flex items-center gap-2 bg-background text-lnt-navy hover:bg-lnt-cyan hover:text-lnt-navy"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR THREE BUSINESS PILLARS */}
      <section id="pillars" className="section-padding bg-surface scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border ${pillar.borderAccent} bg-background shadow-sm transition-all duration-300 hover:shadow-lg min-h-[250px]`}
              >
                {/* Ảnh nền tràn bên phải + fade hòa vào nền thẻ */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-[60%] sm:w-[56%] overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent" />
                </div>

                {/* Ribbon badge số bám sát góc trên bên trái */}
                <div
                  className={`absolute top-0 left-0 z-20 flex h-11 w-14 items-center justify-center rounded-br-2xl ${pillar.badgeBg} text-base font-extrabold text-white shadow-xs tabular-nums`}
                >
                  {pillar.number}
                </div>

                {/* Nội dung chính bên trái (không bullet) */}
                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <div>
                    <h3 className="pl-12 text-lg font-bold text-title leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="mt-4 max-w-[66%] text-sm text-body-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#core-services"
                      className={`inline-flex items-center gap-1.5 rounded-full border bg-background/95 px-4 py-1.5 text-xs font-semibold transition-colors ${pillar.btnAccent}`}
                    >
                      <span>Explore Services</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES */}
      <section id="core-services" className="section-padding bg-background scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="heading-section">Our Core Services</h2>
            <p className="text-lead text-body-muted mt-2">
              Select or cycle through a service to inspect its scope, architecture, and deliverables.
            </p>
          </div>

          {(() => {
            const total = coreServices.length
            const wrap = (idx: number) => ((idx % total) + total) % total
            const activeService = coreServices[activeServiceIndex]
            const ActiveIcon = activeService.icon
            const offsets = [-2, -1, 0, 1, 2]

            return (
              <div className="space-y-6">
                {/* Hàng chức năng vòng lặp */}
                <div className="relative flex items-center gap-2 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => handleSelectService(activeServiceIndex - 1)}
                    aria-label="Previous service"
                    className="z-20 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-background text-lnt-navy shadow-sm transition-colors hover:border-lnt-blue hover:text-lnt-blue"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <div className="grid flex-1 grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 items-stretch">
                    {offsets.map((offset) => {
                      const targetIndex = wrap(activeServiceIndex + offset)
                      const service = coreServices[targetIndex]
                      const Icon = service.icon
                      const isCenter = offset === 0
                      const hideOnMobile = Math.abs(offset) === 2

                      return (
                        <button
                          key={`${offset}-${targetIndex}`}
                          type="button"
                          onClick={() => handleSelectService(targetIndex)}
                          aria-pressed={isCenter}
                          className={[
                            'group flex flex-col items-center justify-center text-center rounded-2xl border p-3.5 sm:p-4 transition-all duration-300',
                            hideOnMobile ? 'hidden lg:flex' : 'flex',
                            isCenter
                              ? 'border-lnt-blue bg-surface shadow-md ring-2 ring-lnt-blue/20 scale-[1.02] z-10'
                              : 'border-slate-200/80 bg-background/85 opacity-65 hover:opacity-100 hover:border-lnt-blue/40',
                          ].join(' ')}
                        >
                          <div
                            className={[
                              'mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300',
                              isCenter
                                ? 'bg-lnt-navy text-lnt-cyan'
                                : 'bg-lnt-blue/10 text-lnt-blue group-hover:bg-lnt-blue/15',
                            ].join(' ')}
                          >
                            <Icon size={20} />
                          </div>
                          <span
                            className={[
                              'text-xs leading-snug line-clamp-2 transition-colors duration-300',
                              isCenter ? 'font-bold text-title' : 'font-medium text-body-muted',
                            ].join(' ')}
                          >
                            {service.title}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectService(activeServiceIndex + 1)}
                    aria-label="Next service"
                    className="z-20 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-background text-lnt-navy shadow-sm transition-colors hover:border-lnt-blue hover:text-lnt-blue"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Dots điều hướng */}
                <div className="flex items-center justify-center gap-2">
                  {coreServices.map((service, idx) => (
                    <button
                      key={service.title}
                      type="button"
                      onClick={() => handleSelectService(idx)}
                      aria-label={`Select ${service.title}`}
                      className={[
                        'h-2 rounded-full transition-all duration-300',
                        idx === activeServiceIndex
                          ? 'w-7 bg-lnt-blue'
                          : 'w-2 bg-slate-300 hover:bg-slate-400',
                      ].join(' ')}
                    />
                  ))}
                </div>

                {/* Bảng chi tiết full chiều ngang — giữ khung ổn định, ẩn hẳn rồi hiện lại */}
                <div className="w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-surface shadow-sm min-h-[340px] lg:min-h-[360px]">
                  <div
                    className={[
                      'grid grid-cols-1 lg:grid-cols-12 items-stretch h-full transition-all duration-300 ease-out',
                      isDetailVisible
                        ? 'opacity-100 translate-y-0 scale-100'
                        : 'opacity-0 translate-y-2.5 scale-[0.99] pointer-events-none',
                    ].join(' ')}
                  >
                    <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[280px] overflow-hidden">
                      <img
                        src={activeService.image}
                        alt={activeService.title}
                        className="h-full w-full object-cover object-center"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-lnt-navy/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-surface/35" />
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-lnt-navy/90 px-3 py-1 text-xs font-bold text-lnt-cyan tabular-nums">
                        {String(activeServiceIndex + 1).padStart(2, '0')} /{' '}
                        {String(total).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-xl bg-lnt-blue/10 px-3 py-1.5 text-xs font-bold text-lnt-blue">
                          <ActiveIcon size={15} />
                          <span>Core Capability</span>
                        </div>

                        <h3 className="mt-4 text-xl sm:text-2xl font-bold text-title tracking-tight">
                          {activeService.title}
                        </h3>

                        <p className="mt-2.5 text-sm sm:text-base text-body-muted leading-relaxed">
                          {activeService.summary}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeService.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm font-medium text-title"
                            >
                              <CheckCircle2
                                size={16}
                                className="text-lnt-blue shrink-0 mt-0.5"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-body-muted">
                          Need a tailored scope for this capability?
                        </span>
                        <Link
                          to="/#contact"
                          className="inline-flex items-center gap-1.5 rounded-full bg-lnt-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-lnt-blue"
                        >
                          <span>Discuss This Service</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
            )
          })()}
          
        </div>
      </section>
      
      {/* 4. WHY CHOOSE LNTSOFT? */}
      <section className="py-8 sm:py-10 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-[#f1f5fb] px-6 py-5 sm:px-8 sm:py-6 shadow-2xs">
            <div className="flex flex-col lg:flex-row lg:items-center lg:divide-x lg:divide-slate-300/80 gap-6 lg:gap-0">
              {/* Cột tiêu đề */}
              <div className="shrink-0 lg:pr-7">
                <h3 className="text-lg sm:text-xl font-extrabold text-lnt-navy leading-tight">
                  Why Choose LNTSOFT?
                </h3>
                <p className="mt-1 text-xs font-medium text-lnt-navy/80">
                  Your Trusted IT &amp; Digital Transformation Partner
                </p>
              </div>

              {/* 4 mục với đường kẻ dọc ngăn cách giống hình */}
              <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-slate-300/80">
                {whyChooseItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3.5 lg:px-5"
                    >
                      <Icon
                        size={36}
                        strokeWidth={1.75}
                        className="shrink-0 text-lnt-blue"
                      />
                      <div>
                        <div className="text-sm font-bold text-lnt-navy leading-snug">
                          {item.title}
                        </div>
                        <p className="mt-0.5 text-xs text-body-muted leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA BANNER */}
      <section className="relative overflow-hidden bg-[#02193d] text-white py-10 sm:py-12">
        {/* Ảnh quả địa cầu / mạng lưới ánh sáng bên trái */}
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80"
          alt="Global digital transformation"
          className="pointer-events-none absolute inset-y-0 left-0 h-full w-full sm:w-[55%] object-cover object-left opacity-70"
        />
        {/* Dải sáng chéo nhẹ góc phải & lớp phủ hòa màu */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#02193d]/25 via-[#032459]/90 to-[#02193d]" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-lnt-blue/25 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Khoảng trống cân đối bên trái trên desktop để chữ nằm giữa giống hình */}
          <div className="hidden lg:block lg:w-40 shrink-0" aria-hidden="true" />

          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Let&apos;s Transform Your Business Together.
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200/90">
              Talk to our consultants about your business challenges and technology opportunities.
            </p>
          </div>

          <Link
            to="/#contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-lnt-navy shadow-md transition-all hover:bg-lnt-cyan hover:text-lnt-navy"
          >
            <span>Contact Us</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </div>
  )
}