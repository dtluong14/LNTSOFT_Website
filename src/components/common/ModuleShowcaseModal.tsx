import React, { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Image as ImageIcon,
  Layers,
  X,
} from 'lucide-react'

export interface ShowcaseImage {
  src: string
  caption?: string
  title?: string
}

export interface ShowcaseWorkflowStep {
  step?: string | number
  title: string
  description?: string
  tag?: string
}

export interface ShowcaseModalItem {
  id: string
  number?: number
  badge?: string
  fullName: string
  title?: string
  description?: string
  icon?: React.ComponentType<{ size?: number; className?: string }>
  image?: string
  images?: Array<string | ShowcaseImage>
  features?: string[]
  workflowTitle?: string
  workflowSteps?: ShowcaseWorkflowStep[]
  ctaLabel?: string
  url?: string
}

interface ModuleShowcaseModalProps {
  items: ShowcaseModalItem[]
  activeId: string | null
  onSelectId: (id: string | null) => void
  categoryLabel?: string
  hideEmptyGallery?: boolean
}

const CARD_TILTS_DEG = [-4.5, 3, -2.5, 3.5, -3.5, 2.5, -3, 4]

function extractImageSrc(img: string | ShowcaseImage): string | null {
  if (typeof img === 'string') {
    const trimmed = img.trim()
    return trimmed || null
  }
  return img?.src?.trim() || null
}

function collectImageUrls(item: ShowcaseModalItem): string[] {
  const urls: string[] = []
  if (item.image?.trim()) {
    urls.push(item.image.trim())
  }
  for (const raw of item.images ?? []) {
    const src = extractImageSrc(raw)
    if (src && !urls.includes(src)) {
      urls.push(src)
    }
  }
  return urls
}

function getWorkflowColumnsPerRow(count: number): number {
  if (count <= 1) return 1
  if (count === 2) return 2
  if (count === 3) return 3
  if (count === 4) return 4
  if (count === 5) return 5
  if (count === 6) return 3
  if (count <= 8) return 4
  return 5
}

function chunkSteps<T>(items: T[], size: number): T[][] {
  const rows: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}

function getDeckOverlapClass(count: number): string {
  if (count <= 3) return '-ml-3 sm:-ml-4'
  if (count <= 5) return '-ml-8 sm:-ml-10'
  if (count <= 7) return '-ml-12 sm:-ml-14'
  return '-ml-16 sm:-ml-20'
}

function getWorkflowRowGridClass(cols: number): string {
  if (cols <= 1) return 'md:grid-cols-1 md:max-w-xs'
  if (cols === 2) return 'md:grid-cols-2 md:max-w-md'
  if (cols === 3) return 'md:grid-cols-3 md:max-w-xl'
  if (cols === 5) return 'md:grid-cols-5'
  return 'md:grid-cols-4'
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
 * Shared single-frame module detail modal:
 * - Top Left: List of Function
 * - Top Right: Workflow (connected horizontal track with step descriptions)
 * - Bottom: Clean equal-sized tilted overlapping screenshots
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

  const imageUrls = useMemo(
    () => (activeItem ? collectImageUrls(activeItem) : []),
    [activeItem]
  )

  const workflowSteps = activeItem?.workflowSteps ?? []
  const workflowCols = getWorkflowColumnsPerRow(workflowSteps.length)
  const workflowRows = useMemo(
    () => chunkSteps(workflowSteps, workflowCols),
    [workflowSteps, workflowCols]
  )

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

  const features = activeItem?.features ?? []
  const IconComponent = activeItem?.icon
  const action = getActionTarget(activeItem?.url)
  const showMediaRow = imageUrls.length > 0 || !hideEmptyGallery
  const deckOverlapClass = getDeckOverlapClass(imageUrls.length)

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
            className="relative flex w-full max-w-7xl max-h-[94vh] lg:h-[min(88vh,780px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-background shadow-2xl"
          >
            {/* Brand Top Accent */}
            <div className="h-1 w-full bg-gradient-to-r from-lnt-blue via-lnt-cyan to-lnt-navy shrink-0" />

            {/* Modal Header */}
            <div className="flex items-start sm:items-center justify-between gap-4 border-b border-slate-200 bg-background px-4 py-2.5 sm:px-6 shrink-0">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xs font-bold text-black truncate hidden md:inline">
                    {categoryLabel}
                  </span>
                  <span
                    id="module-showcase-modal-title"
                    className="inline-flex items-center gap-1.5 rounded-full bg-lnt-blue/10 px-2.5 py-0.5 text-xs font-semibold text-lnt-blue shrink-0"
                  >
                    {IconComponent && <IconComponent size={13} />}
                    <span>
                      {activeItem.badge ||
                        (activeItem.number != null ? `• ${activeItem.fullName}` : activeItem.fullName)}
                    </span>
                  </span>
                </div>

                {activeItem.description && (
                  <p className="text-xs text-body-muted leading-snug max-w-4xl">
                    {activeItem.description}
                  </p>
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

            {/* Body: Top (List of Function Left | Workflow Right) + Bottom (Tilted Overlapping Images) */}
            <div className="flex-1 overflow-y-auto lg:overflow-hidden px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col justify-between gap-4 min-h-0">
              {/* Top Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch shrink-0">
                {/* Left: List of Function */}
                <div className="lg:col-span-5 flex flex-col space-y-2.5">
                  <div className="flex items-center gap-1.5 border-b border-slate-200/80 pb-1.5 text-[11px] font-bold tracking-wider text-lnt-navy">
                    <Layers size={13} className="text-lnt-blue" />
                    <span>List of Function</span>
                  </div>

                  {features.length > 0 ? (
                    <div
                      className={`grid gap-1.5 ${
                        features.length > 5 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {features.map((feat, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-slate-200/75 bg-surface/65 px-2.5 py-1.5 hover:border-lnt-blue/35 hover:bg-lnt-blue/[0.03] transition-colors"
                        >
                          <span className="text-[11px] sm:text-xs font-medium text-title leading-tight">
                            • {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex-1 rounded-xl border border-dashed border-slate-200 bg-surface/50 px-4 py-6 text-center text-xs text-body-muted">
                      Chưa có danh sách chức năng cho phân hệ này.
                    </div>
                  )}
                </div>

                {/* Right: Workflow */}
                <div className="lg:col-span-7 flex flex-col space-y-2.5">
                  <div className="flex items-center gap-1.5 border-b border-slate-200/80 pb-1.5 text-[11px] font-bold tracking-wider text-lnt-navy">
                    <GitBranch size={13} className="text-lnt-blue" />
                    <span>{activeItem.workflowTitle || 'Workflow Management'}</span>
                  </div>

                  {workflowSteps.length > 0 ? (
                    <div className="flex-1 rounded-xl bg-surface/80 border border-slate-200/80 px-3 py-3.5 sm:px-4 flex flex-col justify-center gap-4">
                      {workflowRows.map((row, rowIdx) => {
                        const isPrimaryRow = rowIdx % 2 === 0
                        const circleColorClass = isPrimaryRow
                          ? 'bg-lnt-blue text-white'
                          : 'bg-lnt-navy text-white'
                        const lineColorClass = isPrimaryRow
                          ? 'bg-lnt-blue/25'
                          : 'bg-lnt-navy/25'

                        return (
                          <div
                            key={rowIdx}
                            className={`mx-auto w-full grid grid-cols-2 gap-y-3 ${getWorkflowRowGridClass(
                              row.length
                            )}`}
                          >
                            {row.map((wf, colIdx) => {
                              const globalIdx = rowIdx * workflowCols + colIdx
                              const stepNumber =
                                wf.step != null
                                  ? String(wf.step).padStart(2, '0')
                                  : String(globalIdx + 1).padStart(2, '0')

                              return (
                                <div
                                  key={globalIdx}
                                  className="relative flex flex-col items-center text-center px-1.5"
                                >
                                  {colIdx > 0 && (
                                    <span
                                      className={`hidden md:block absolute top-4 left-0 right-1/2 h-0.5 ${lineColorClass}`}
                                      aria-hidden="true"
                                    />
                                  )}
                                  {colIdx < row.length - 1 && (
                                    <span
                                      className={`hidden md:block absolute top-4 left-1/2 right-0 h-0.5 ${lineColorClass}`}
                                      aria-hidden="true"
                                    />
                                  )}

                                  <div
                                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold tabular-nums shadow-xs ${circleColorClass}`}
                                  >
                                    {stepNumber}
                                  </div>

                                  <div className="mt-1.5 text-[11px] sm:text-xs font-bold text-lnt-navy leading-snug">
                                    {wf.title}
                                  </div>

                                  {wf.description && (
                                    <p className="mt-1 text-[10.5px] text-body-muted leading-snug">
                                      {wf.description}
                                    </p>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="flex-1 rounded-xl border border-dashed border-slate-200 bg-surface/50 px-4 py-6 flex flex-col items-center justify-center text-center">
                      <GitBranch size={20} className="text-lnt-blue/50 mb-1.5" />
                      <span className="text-xs font-medium text-body-muted">
                        Workflow chưa được cấu hình (hỗ trợ 3–10 bước)
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Row: Clean Equal-Sized Tilted Overlapping Screens */}
              {showMediaRow && (
                <div className="flex-1 min-h-0 flex flex-col pt-2 border-t border-slate-200/80">
                  {imageUrls.length > 0 ? (
                    <div className="flex-1 min-h-0 flex items-center justify-start xl:justify-center overflow-x-auto py-6 px-4 sm:px-6">
                      <div className="flex items-center mx-auto">
                        {imageUrls.map((src, idx) => {
                          const tiltDeg = CARD_TILTS_DEG[idx % CARD_TILTS_DEG.length]
                          const verticalOffset = idx % 2 === 0 ? '-4px' : '6px'

                          return (
                            <div
                              key={idx}
                              style={
                                {
                                  '--card-tilt': `${tiltDeg}deg`,
                                  '--card-y': verticalOffset,
                                  zIndex: idx + 1,
                                } as React.CSSProperties
                              }
                              className={`relative w-[185px] sm:w-[215px] xl:w-[228px] h-[145px] sm:h-[164px] xl:h-[176px] shrink-0 rounded-2xl border-2 border-white bg-background p-1.5 ring-1 ring-slate-200/90 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.22)] transition-all duration-300 ease-out [transform:translateY(var(--card-y))_rotate(var(--card-tilt))] hover:[transform:translateY(-6px)_rotate(0deg)_scale(1.05)] hover:!z-50 hover:ring-lnt-blue/50 hover:shadow-[0_24px_45px_-12px_rgba(15,23,42,0.35)] ${
                                idx > 0 ? deckOverlapClass : ''
                              }`}
                            >
                              <div className="h-full w-full overflow-hidden rounded-xl bg-surface border border-slate-100 flex items-center justify-center p-1">
                                <img
                                  src={src}
                                  alt={`${activeItem.fullName} preview ${idx + 1}`}
                                  className="max-h-full max-w-full w-auto h-auto object-contain block"
                                />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 my-2 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-surface/60 px-6 text-center">
                      <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-lnt-blue/10 text-lnt-blue">
                        {IconComponent ? <IconComponent size={18} /> : <ImageIcon size={18} />}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-title">
                        {activeItem.fullName} — System Screens
                      </div>
                      <p className="mt-0.5 text-xs text-body-muted">
                        Các hình ảnh đồng kích thước sẽ xếp nghiêng đè nhẹ lên nhau tại khu vực này.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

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
                    <span>{activeItem.ctaLabel || 'Request Demo'}</span>
                    <ArrowRight size={14} />
                  </a>
                ) : (
                  <Link
                    to={action.href}
                    onClick={() => onSelectId(null)}
                    className="btn-brand-primary py-1.5 px-4 text-xs sm:text-sm"
                  >
                    <span>{activeItem.ctaLabel || 'Request Demo'}</span>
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
