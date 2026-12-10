import { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import {
  ModuleShowcaseBody,
  type ShowcaseBenefitItem,
  type ShowcaseModalItem,
  type ShowcaseTextCard,
  type ShowcaseWorkflowStep,
} from './ModuleShowcaseFormats'

export type {
  ShowcaseBenefitItem,
  ShowcaseModalItem,
  ShowcaseTextCard,
  ShowcaseWorkflowStep,
}

interface ModuleShowcaseModalProps {
  items: ShowcaseModalItem[]
  activeId: string | null
  onSelectId: (id: string | null) => void
  categoryLabel?: string
  hideEmptyGallery?: boolean
}

function getActionTarget(url?: string): { type: 'route' | 'external' | 'contact'; href: string } {
  if (!url || url.startsWith('#')) {
    return { type: 'contact', href: '/#contact' }
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return { type: 'external', href: url }
  }
  return { type: 'route', href: url }
}

/**
 * Shared single-frame module detail modal shell (Header, Navigation, Footer).
 */
export function ModuleShowcaseModal({
  items,
  activeId,
  onSelectId,
  categoryLabel = 'Module Details',
  hideEmptyGallery = false,
}: ModuleShowcaseModalProps) {
  const activeIndex = useMemo(
    () => (activeId ? items.findIndex((item) => item.id === activeId) : -1),
    [items, activeId]
  )
  const activeItem = activeIndex >= 0 ? items[activeIndex] : null

  useEffect(() => {
    if (!activeItem) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectId(null)
        return
      }
      if (items.length <= 1) return
      if (e.key === 'ArrowLeft') {
        onSelectId(items[(activeIndex - 1 + items.length) % items.length].id)
      } else if (e.key === 'ArrowRight') {
        onSelectId(items[(activeIndex + 1) % items.length].id)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeItem, activeIndex, items, onSelectId])

  if (typeof document === 'undefined') return null

  const switchModuleByOffset = (offset: number) => {
    if (items.length <= 1 || activeIndex < 0) return
    onSelectId(items[(activeIndex + offset + items.length) % items.length].id)
  }

  const IconComponent = activeItem?.icon
  const action = getActionTarget(activeItem?.url)
  const isDescriptionOnlyStyle = Boolean(
    activeItem &&
      (activeItem.features?.length ?? 0) === 0 &&
      !activeItem.functionImage?.trim() &&
      (activeItem.workflowSteps?.length ?? 0) === 0
  )
  const descriptionParagraphs = isDescriptionOnlyStyle
    ? []
    : (
        Array.isArray(activeItem?.description)
          ? activeItem.description
          : activeItem?.description?.split(/\n+/) ?? []
      )
        .map((line) => line.trim())
        .filter(Boolean)

  return createPortal(
    <AnimatePresence>
      {activeItem && (
        <motion.div
          key="showcase-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => onSelectId(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-2.5 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-showcase-modal-title"
        >
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-7xl max-h-[94vh] lg:max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-background shadow-2xl"
          >
            {/* Brand Top Accent */}
            <div className="h-1 w-full bg-gradient-to-r from-lnt-blue via-lnt-cyan to-lnt-navy shrink-0" />

            {/* Modal Header */}
            <div className="flex items-start sm:items-center justify-between gap-4 border-b border-slate-200 bg-background px-4 py-2.5 sm:px-6 shrink-0">
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xs md:text-sm font-bold text-black truncate hidden md:inline">
                    {categoryLabel}
                  </span>
                  <span
                    id="module-showcase-modal-title"
                    className="inline-flex items-center gap-1.5 rounded-full bg-lnt-blue/10 px-2.5 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm font-semibold text-lnt-blue max-w-full"
                  >
                    {IconComponent && <IconComponent size={14} className="shrink-0" />}
                    <span className="leading-snug">
                      {activeItem.number != null ? `• ${activeItem.fullName}` : activeItem.fullName}
                    </span>
                  </span>
                </div>

                {descriptionParagraphs.length > 0 && (
                  <div className="space-y-1">
                    {descriptionParagraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-xs sm:text-[13px] text-body-muted leading-snug text-justify"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {items.length > 1 && (
                  <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-surface p-0.5 mr-1">
                    <button
                      type="button"
                      onClick={() => switchModuleByOffset(-1)}
                      className="flex h-6.5 w-6.5 items-center justify-center rounded-full text-body hover:bg-background hover:text-lnt-navy transition-colors cursor-pointer"
                      aria-label="Previous module"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <span className="px-1.5 text-xs font-semibold text-title tabular-nums">
                      {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => switchModuleByOffset(1)}
                      className="flex h-6.5 w-6.5 items-center justify-center rounded-full text-body hover:bg-background hover:text-lnt-navy transition-colors cursor-pointer"
                      aria-label="Next module"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onSelectId(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-surface text-body hover:border-slate-300 hover:bg-background hover:text-title transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Inner Content */}
            <ModuleShowcaseBody
              activeItem={activeItem}
              hideEmptyGallery={hideEmptyGallery}
            />

            {/* Footer Bar */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-surface px-4 py-2.5 sm:px-6 shrink-0">
              <span className="text-xs text-body-muted hidden sm:inline">
                Esc for close • ← / → switch fast modules
              </span>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => onSelectId(null)}
                  className="btn-secondary-pill py-1.5 px-4 text-xs sm:text-sm"
                >
                  Close
                </button>

                {action.type === 'external' ? (
                  <a
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brand-primary py-1.5 px-4 text-xs sm:text-sm"
                  >
                    <span>Request Demo</span>
                    <ArrowRight size={14} />
                  </a>
                ) : (
                  <Link
                    to={action.href}
                    onClick={() => onSelectId(null)}
                    className="btn-brand-primary py-1.5 px-4 text-xs sm:text-sm"
                  >
                    <span>Request Demo</span>
                    <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default ModuleShowcaseModal
