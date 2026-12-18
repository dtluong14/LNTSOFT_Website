import { useState, type FormEvent } from 'react'
import {
  ChevronRight,
  ChevronUp,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'FXPRO Product Suite', href: '#products' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'Resources', href: '#resources' },
  { label: 'News & Events', href: '#news' },
  { label: 'Contact Us', href: '#contact' },
]

const contactItems = [
  {
    icon: MapPin,
    text: 'Lot T2-4, D1 Street, SaiGon Hi Tech-Park, Tang Nhon Phu, HCMC',
    href: 'https://www.google.com/maps?um=1&ie=UTF-8&fb=1&gl=vn&sa=X&geocode=KaNqglRHJ3UxMfvQnOO-XqgQ&daddr=L%C3%B4+T2-4,+%C4%90.+D1,+T%C4%83ng+Nh%C6%A1n+Ph%C3%BA,+H%E1%BB%93+Ch%C3%AD+Minh+70000',
  },
  {
    icon: Phone,
    text: '+84 28 1234 5678',
    href: 'tel:+842812345678',
  },
  {
    icon: Mail,
    text: 'info@lntsoft.com',
    href: 'mailto:info@lntsoft.com',
  },
]

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function YouTubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

const socialLinks = [
  { label: 'LinkedIn', icon: LinkedInIcon, href: '#linkedin' },
  { label: 'YouTube', icon: YouTubeIcon, href: '#youtube' },
  { label: 'Website', icon: Globe, href: '#website' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms of Use', href: '#terms' },
  { label: 'Sitemap', href: '#sitemap' },
]

function Contact() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#061838] via-[#092452] to-[#0a2f6e] text-white"
    >
      {/* Subtle decorative wave/glow in bottom right */}
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-[520px] rounded-full bg-lnt-blue/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-44 w-2/3 bg-gradient-to-tl from-lnt-blue/15 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-14 pb-8 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-3">
            <a href="#" className="inline-block">
              <div className="text-3xl font-extrabold tracking-tight leading-none">
                <span className="text-white">LNT</span>
                <span className="text-[#1e88ff]">SOFT</span>
              </div>
              <div className="mt-1 text-xs font-medium text-slate-300">
                Enterprise Management Software
              </div>
            </a>

            <div className="mt-4 h-0.5 w-10 bg-lnt-cyan" />

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Delivering intelligent ERP &amp; MES solutions for the apparel industry,
              helping businesses operate smarter, grow stronger.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-[#1e88ff]"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white">Quick Links</h3>
            <div className="mt-2 h-0.5 w-8 bg-[#1e88ff]" />

            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center justify-between text-sm text-slate-300 transition-colors duration-200 hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      size={14}
                      className="text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-lnt-cyan"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white">Contact Us</h3>
            <div className="mt-2 h-0.5 w-8 bg-[#1e88ff]" />

            <ul className="mt-5 space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1273eb] text-white shadow-sm">
                      <Icon size={16} />
                    </span>
                    <span className="text-sm leading-snug text-slate-300">
                      {item.text}
                    </span>
                  </div>
                )

                return (
                  <li key={item.text}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block transition-opacity duration-200 hover:opacity-85"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white">Stay Connected</h3>
            <div className="mt-2 h-0.5 w-8 bg-[#1e88ff]" />

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              Get the latest updates on our products, industry insights and events.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4">
              <div className="flex overflow-hidden rounded-lg bg-white shadow-md">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (subscribed) setSubscribed(false)
                  }}
                  placeholder="Your email address"
                  className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-[#1273eb] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0d5ec4]"
                >
                  Subscribe
                </button>
              </div>
              {subscribed && (
                <p className="mt-2 text-xs text-lnt-cyan">
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 lg:flex-row">
          <div>
            &copy; 2025 <span className="font-semibold text-white">LNTSOFT</span>. All
            rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {legalLinks.map((link, idx) => (
              <span key={link.label} className="flex items-center gap-3">
                <a
                  href={link.href}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </a>
                {idx < legalLinks.length - 1 && (
                  <span className="text-white/30">|</span>
                )}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 border-r border-white/15 pr-4">
              <div className="text-center leading-tight">
                <div className="text-sm font-black tracking-wide text-white">ISO</div>
                <div className="text-[10px] text-slate-300">9001:2015</div>
              </div>

              <div className="flex items-center gap-1.5 border-l border-white/15 pl-4">
                <div className="grid grid-cols-2 gap-0.5">
                  <span className="h-2 w-2 bg-white" />
                  <span className="h-2 w-2 bg-white" />
                  <span className="h-2 w-2 bg-white" />
                  <span className="h-2 w-2 bg-white" />
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-semibold text-white">Microsoft</div>
                  <div className="text-[9px] text-slate-300">Solutions Partner</div>
                </div>
              </div>

              <div className="border-l border-white/15 pl-4 text-center leading-tight">
                <div className="text-[11px] font-extrabold tracking-wider text-white">
                  ORACLE
                </div>
                <div className="text-[10px] text-slate-300">Partner</div>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1273eb] text-white shadow-md transition-colors duration-200 hover:bg-[#0d5ec4]"
            >
              <ChevronUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Contact
