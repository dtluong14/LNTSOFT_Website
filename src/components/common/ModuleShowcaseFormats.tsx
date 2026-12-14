import React, { useMemo } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Sparkles,
} from 'lucide-react'

export interface ShowcaseWorkflowStep {
  step?: string | number
  title: string
  description?: string
}

export interface ShowcaseBenefitItem {
  icon?: React.ComponentType<{ size?: number; className?: string }>
  title: string
  description?: string
}

export interface ShowcaseTextCard {
  step?: string | number
  label?: string
  title: string
  description?: string
  image?: string
}

export interface ShowcaseListGroup {
  title: string
  icon?: React.ComponentType<{ size?: number; className?: string }>
  items: string[]
}

export interface ShowcaseModalItem {
  id: string
  number?: number
  fullName: string
  description?: string | string[]
  icon?: React.ComponentType<{ size?: number; className?: string }>

  // Trên - Trái: Danh sách chức năng (+ 1 ảnh nhỏ bên dưới nếu có)
  features?: string[]
  functionImage?: string

  // Trên - Phải: Hiện Workflow nếu có workflowSteps (kèm ảnh ngang bên dưới nếu có workflowImage), hoặc 1 ảnh Overview nếu chỉ có workflowImage
  workflowTitle?: string
  workflowSteps?: ShowcaseWorkflowStep[]
  workflowImage?: string

  // Dưới: Hiện theo dữ liệu truyền vào (keyBenefits | textCards | listGroups | images)
  images?: string[]
  keyBenefits?: ShowcaseBenefitItem[]
  textCards?: Array<string | ShowcaseTextCard>
  listGroups?: ShowcaseListGroup[]

  url?: string
}

interface ModuleShowcaseBodyProps {
  activeItem: ShowcaseModalItem
  hideEmptyGallery?: boolean
}

const CARD_TILTS_DEG = [-4.5, 3, -2.5, 3.5, -3.5, 2.5, -3, 4]

function parseDescriptionParagraphs(description?: string | string[]): string[] {
  const raw = Array.isArray(description) ? description : description?.split(/\n+/) ?? []
  return raw.map((line) => line.trim()).filter(Boolean)
}

function collectGalleryImages(item: ShowcaseModalItem): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  for (const raw of item.images ?? []) {
    const src = raw?.trim()
    if (src && !seen.has(src)) {
      seen.add(src)
      result.push(src)
    }
  }
  return result
}

function chunkSteps<T>(items: T[], size: number): T[][] {
  const rows: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}

function getWorkflowCols(count: number): number {
  if (count <= 5) return Math.max(count, 1)
  if (count === 6) return 3
  if (count <= 8) return 4
  return 5
}

function getWorkflowGridClass(cols: number): string {
  if (cols === 1) return 'md:grid-cols-1 md:max-w-xs'
  if (cols === 2) return 'md:grid-cols-2 md:max-w-md'
  if (cols === 3) return 'md:grid-cols-3 md:max-w-xl'
  if (cols === 5) return 'md:grid-cols-5'
  return 'md:grid-cols-4'
}

function getDeckOverlapClass(count: number): string {
  if (count <= 3) return '-ml-3 sm:-ml-4'
  if (count <= 5) return '-ml-8 sm:-ml-10'
  if (count <= 7) return '-ml-14 sm:-ml-20'
  return '-ml-16 sm:-ml-24'
}

function getBenefitsGridClass(count: number): string {
  if (count <= 1) return 'grid-cols-1 max-w-xl'
  if (count === 3 || count === 5 || count === 6) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
  return 'grid-cols-1 sm:grid-cols-2'
}

function getTextCardsGridClass(count: number): string {
  if (count <= 1) return 'grid-cols-1 max-w-xs mx-auto'
  if (count === 2) return 'grid-cols-1 sm:grid-cols-2 max-w-lg mx-auto'
  if (count === 3) return 'grid-cols-1 sm:grid-cols-3 max-w-2xl mx-auto'
  if (count === 4) return 'grid-cols-2 sm:grid-cols-4 max-w-4xl mx-auto'
  if (count === 5) return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
  if (count === 6) return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
  if (count === 7) return 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7'
  return 'grid-cols-2 sm:grid-cols-4'
}

/** Trên - Trái: Danh sách chức năng (+ 1 ảnh nhỏ bên dưới nếu có) */
function FunctionSection({ item }: { item: ShowcaseModalItem }) {
  const features = item.features ?? []
  const functionImg = item.functionImage?.trim() || null

  return (
    <div className="lg:col-span-5 flex flex-col space-y-2 min-h-0">
      <div className="flex items-center gap-1.5 border-b border-slate-200/80 pb-1.5 text-[11px] font-bold tracking-wider text-lnt-navy shrink-0">
        <Layers size={13} className="text-lnt-blue" />
        <span>List of Function</span>
      </div>

      {features.length > 0 ? (
        <div
          className={`grid gap-1.5 lg:max-h-[235px] lg:overflow-y-auto custom-scrollbar pr-0.5 ${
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
      ) : !functionImg ? (
        <div className="flex-1 rounded-xl border border-dashed border-slate-200 bg-surface/50 px-4 py-6 text-center text-xs text-body-muted">
          Chưa có danh sách chức năng cho phân hệ này.
        </div>
      ) : null}

      {functionImg && (
        <div className="rounded-xl border border-slate-200/80 bg-surface/75 p-1.5 flex items-center justify-center">
          <div className="w-full h-28 sm:h-32 overflow-hidden rounded-lg bg-background flex items-center justify-center">
            <img
              src={functionImg}
              alt={`${item.fullName} preview`}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}

/** Trên - Phải: Hiện Workflow hoặc 1 ảnh Overview thay thế */
function WorkflowOrImageSection({ item }: { item: ShowcaseModalItem }) {
  const steps = item.workflowSteps ?? []
  const workflowImg = item.workflowImage?.trim() || null
  const isImageMode = steps.length === 0 && Boolean(workflowImg)
  const cols = getWorkflowCols(steps.length)
  const rows = chunkSteps(steps, cols)

  return (
    <div className="lg:col-span-7 flex flex-col space-y-2 min-h-0">
      <div className="flex items-center gap-1.5 border-b border-slate-200/80 pb-1.5 text-[11px] font-bold tracking-wider text-lnt-navy shrink-0">
        {isImageMode ? (
          <ImageIcon size={13} className="text-lnt-blue" />
        ) : (
          <GitBranch size={13} className="text-lnt-blue" />
        )}
        <span>
          {item.workflowTitle || (isImageMode ? 'Overview' : 'Workflow Management')}
        </span>
      </div>

      {isImageMode && workflowImg ? (
        <div className="flex-1 rounded-xl bg-surface/80 border border-slate-200/80 p-1.5 flex items-center justify-center overflow-hidden">
          <div className="w-full h-[195px] sm:h-[225px] lg:h-[235px] overflow-hidden rounded-lg bg-background flex items-center justify-center">
            <img
              src={workflowImg}
              alt={`${item.fullName} overview`}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      ) : steps.length > 0 ? (
        <div className="flex-1 flex flex-col gap-2 min-h-0">
          <div
            className={`rounded-xl bg-surface/80 border border-slate-200/80 px-3 sm:px-4 flex flex-col justify-center gap-4 ${
              workflowImg ? 'py-3' : 'flex-1 py-3.5 min-h-[210px]'
            }`}
          >
            {rows.map((row, rowIdx) => {
              const isPrimary = rowIdx % 2 === 0
              return (
                <div
                  key={rowIdx}
                  className={`mx-auto w-full grid grid-cols-2 gap-y-3 ${getWorkflowGridClass(row.length)}`}
                >
                  {row.map((wf, colIdx) => {
                    const globalIdx = rowIdx * cols + colIdx
                    const stepNo =
                      wf.step != null
                        ? String(wf.step).padStart(2, '0')
                        : String(globalIdx + 1).padStart(2, '0')

                    return (
                      <div key={globalIdx} className="relative flex flex-col items-center text-center px-1.5">
                        {colIdx > 0 && (
                          <span
                            className={`hidden md:block absolute top-4 left-0 right-1/2 h-0.5 ${isPrimary ? 'bg-lnt-blue/25' : 'bg-lnt-navy/25'}`}
                            aria-hidden="true"
                          />
                        )}
                        {colIdx < row.length - 1 && (
                          <span
                            className={`hidden md:block absolute top-4 left-1/2 right-0 h-0.5 ${isPrimary ? 'bg-lnt-blue/25' : 'bg-lnt-navy/25'}`}
                            aria-hidden="true"
                          />
                        )}
                        <div
                          className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold tabular-nums shadow-xs text-white ${isPrimary ? 'bg-lnt-blue' : 'bg-lnt-navy'}`}
                        >
                          {stepNo}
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

          {workflowImg && (
            <div className="flex-1 rounded-xl bg-surface/80 border border-slate-200/80 overflow-hidden">
              <div className="w-full h-[96px] sm:h-[112px] lg:h-[124px] overflow-hidden bg-background">
                <img
                  src={workflowImg}
                  alt={`${item.fullName} workflow`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 rounded-xl border border-dashed border-slate-200 bg-surface/50 px-4 py-6 flex flex-col items-center justify-center text-center min-h-[195px]">
          <GitBranch size={20} className="text-lnt-blue/50 mb-1.5" />
          <span className="text-xs font-medium text-body-muted">
            Chưa có Workflow hoặc hình ảnh Overview cho phân hệ này.
          </span>
        </div>
      )}
    </div>
  )
}

function ImageDeck({
  item,
  images,
  large = false,
}: {
  item: ShowcaseModalItem
  images: string[]
  large?: boolean
}) {
  const overlapClass = getDeckOverlapClass(images.length)
  const cardSizeClass = large
    ? 'w-[220px] sm:w-[255px] xl:w-[280px] h-[165px] sm:h-[195px] xl:h-[215px]'
    : 'w-[205px] sm:w-[240px] xl:w-[260px] h-[155px] sm:h-[180px] xl:h-[196px]'

  return (
    <div className="flex items-center justify-start xl:justify-center overflow-x-auto py-3 px-3 sm:px-5">
      <div className="flex items-center mx-auto">
        {images.map((src, idx) => (
          <div
            key={idx}
            style={
              {
                '--card-tilt': `${CARD_TILTS_DEG[idx % CARD_TILTS_DEG.length]}deg`,
                '--card-y': idx % 2 === 0 ? '-4px' : '5px',
                zIndex: idx + 1,
              } as React.CSSProperties
            }
            className={`relative ${cardSizeClass} shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-surface ring-1 ring-slate-200/90 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.22)] transition-all duration-300 ease-out [transform:translateY(var(--card-y))_rotate(var(--card-tilt))] hover:[transform:translateY(-6px)_rotate(0deg)_scale(1.05)] hover:!z-50 hover:ring-lnt-blue/50 hover:shadow-[0_24px_45px_-12px_rgba(15,23,42,0.35)] ${
              idx > 0 ? overlapClass : ''
            }`}
          >
            <img
              src={src}
              alt={`${item.fullName} preview ${idx + 1}`}
              className="h-full w-full object-cover object-top block"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function ListGroupsGrid({ groups }: { groups: ShowcaseListGroup[] }) {
  return (
    <div
      className={`grid gap-4 w-full ${
        groups.length === 1 ? 'grid-cols-1 max-w-2xl mx-auto' : 'grid-cols-1 md:grid-cols-2'
      }`}
    >
      {groups.map((group, gIdx) => {
        const isPrimary = gIdx % 2 === 0
        const Icon = group.icon
        return (
          <div
            key={gIdx}
            className={`rounded-2xl border-2 bg-white overflow-hidden flex flex-col shadow-xs ${
              isPrimary ? 'border-lnt-blue/60' : 'border-emerald-500/60'
            }`}
          >
            <div
              className={`px-3.5 py-2.5 flex items-center gap-2.5 border-b ${
                isPrimary
                  ? 'bg-lnt-blue/10 border-lnt-blue/20 text-lnt-navy'
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-950'
              }`}
            >
              {Icon && (
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-xs ${
                    isPrimary ? 'bg-lnt-blue' : 'bg-emerald-600'
                  }`}
                >
                  <Icon size={16} />
                </div>
              )}
              <div className="text-xs sm:text-sm font-bold leading-snug">
                {group.title}
              </div>
            </div>

            <div className="p-2.5 space-y-1.5">
              {group.items.map((text, iIdx) => (
                <div
                  key={iIdx}
                  className={`flex items-center gap-2 rounded-full px-2 py-1 text-[11px] sm:text-xs font-medium ${
                    isPrimary ? 'bg-lnt-blue/8 text-lnt-navy' : 'bg-emerald-500/8 text-emerald-950'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white tabular-nums ${
                      isPrimary ? 'bg-lnt-blue' : 'bg-emerald-600'
                    }`}
                  >
                    {iIdx + 1}
                  </span>
                  <span className="leading-snug">{text}</span>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function StepCardsRow({ cards }: { cards: ShowcaseTextCard[] }) {
  return (
    <div className="w-full overflow-x-auto custom-scrollbar pt-3.5 pb-1">
      <div className="flex items-stretch gap-0.5 min-w-max">
        {cards.map((card, idx) => {
          const stepNo = card.step != null ? String(card.step) : String(idx + 1)

          return (
            <div key={idx} className="flex items-center gap-0.5">
              <div className="relative w-[152px] sm:w-[160px] h-full rounded-xl border border-lnt-blue/35 bg-white px-1.5 pt-3.5 pb-2 grid grid-rows-[2.5rem_5rem_1fr] items-center justify-items-center text-center shadow-xs hover:border-lnt-blue transition-colors">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-lnt-blue text-[11px] font-bold text-white tabular-nums shadow-xs ring-2 ring-white">
                  {stepNo}
                </span>
                <div className="flex items-center justify-center text-[11px] font-bold text-lnt-navy leading-[1.25] [text-wrap:balance]">
                  {card.title}
                </div>
                <div className="h-20 w-full overflow-hidden rounded-lg bg-surface/50 flex items-center justify-center">
                  {card.image && (
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                {card.description ? (
                  <p className="self-start pt-2 text-[10.5px] text-body-muted leading-[1.35] [text-wrap:pretty]">
                    {card.description}
                  </p>
                ) : (
                  <span />
                )}
              </div>

              {idx < cards.length - 1 && (
                <ArrowRight
                  size={13}
                  className="shrink-0 text-lnt-blue"
                  aria-hidden="true"
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Dưới: Tự động hiển thị Key Benefits | Thẻ nội dung | hoặc Dãy ảnh xếp nghiêng */
function BottomSection({
  item,
  galleryImages,
}: {
  item: ShowcaseModalItem
  galleryImages: string[]
}) {
  const benefits = item.keyBenefits ?? []
  const cards = (item.textCards ?? []).map((c) => (typeof c === 'string' ? { title: c } : c))

  if (benefits.length > 0) {
    return (
      <>
        <div className="flex items-center gap-1.5 pb-1.5 text-[11px] font-bold tracking-wider text-lnt-navy shrink-0">
          <Sparkles size={13} className="text-lnt-blue" />
          <span>Key Benefits</span>
        </div>
        <div
          className={`grid gap-x-4 gap-y-1.5 w-full ${
            benefits.length > 8 ? 'lg:max-h-[235px] lg:overflow-y-auto custom-scrollbar pr-0.5' : ''
          } ${getBenefitsGridClass(benefits.length)}`}
        >
          {benefits.map((b, idx) => {
            const Icon = b.icon ?? CheckCircle2
            return (
              <div
                key={idx}
                className={`rounded-lg border border-slate-200/70 bg-surface/60 px-2.5 py-1.5 hover:border-lnt-blue/35 hover:bg-background transition-colors flex gap-2.5 ${
                  b.description ? 'items-start' : 'items-center'
                }`}
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-lnt-blue/10 text-lnt-blue">
                  <Icon size={14} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11.5px] sm:text-xs font-semibold text-title leading-tight">
                    {b.title}
                  </div>
                  {b.description && (
                    <p className="mt-0.5 text-[11px] text-body-muted leading-snug">
                      {b.description}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </>
    )
  }

  if (cards.length > 0) {
    return (
      <>
        <div className="flex items-center gap-1.5 pb-2 text-[11px] font-bold tracking-wider text-lnt-navy shrink-0">
          <LayoutGrid size={13} className="text-lnt-blue" />
          <span>Key Highlights</span>
        </div>
        <div className={`grid gap-2.5 w-full py-1 ${getTextCardsGridClass(cards.length)}`}>
          {cards.map((card, idx) => (
            <div key={idx} className="relative pt-1.5 pl-1.5">
              <div
                className="absolute inset-0 right-1.5 bottom-1.5 rounded-xl bg-lnt-blue/85"
                aria-hidden="true"
              />
              <div className="relative h-full min-h-[112px] rounded-xl border border-lnt-blue/35 bg-white/95 backdrop-blur-xs px-2.5 py-2.5 flex flex-col items-center justify-center text-center shadow-xs hover:-translate-y-0.5 transition-transform">
                {card.label && (
                  <span className="mb-1 inline-flex items-center rounded-md bg-lnt-blue/10 px-1.5 py-0.5 text-[10px] font-bold text-lnt-blue">
                    {card.label}
                  </span>
                )}
                <div className="text-[11.5px] sm:text-xs font-bold text-lnt-navy leading-snug">
                  {card.title}
                </div>
                {card.description && (
                  <p className="mt-1 text-[10.5px] text-body-muted leading-snug">
                    {card.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </>
    )
  }

  if (galleryImages.length > 0) {
    return <ImageDeck item={item} images={galleryImages} />
  }

  const Icon = item.icon
  return (
    <div className="my-1 py-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-surface/60 px-6 text-center">
      <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-lnt-blue/10 text-lnt-blue">
        {Icon ? <Icon size={18} /> : <ImageIcon size={18} />}
      </div>
      <div className="text-xs sm:text-sm font-semibold text-title">
        {item.fullName} — System Screens
      </div>
      <p className="mt-0.5 text-xs text-body-muted">
        Có thể thêm danh sách ảnh (images), Key Benefits (keyBenefits), hoặc thẻ nội dung (textCards).
      </p>
    </div>
  )
}

/**
 * Render nội dung bên trong ModuleShowcaseModal.
 */
export function ModuleShowcaseBody({
  activeItem,
  hideEmptyGallery = false,
}: ModuleShowcaseBodyProps) {
  const galleryImages = useMemo(() => collectGalleryImages(activeItem), [activeItem])
  const descriptionParagraphs = useMemo(
    () => parseDescriptionParagraphs(activeItem.description),
    [activeItem.description]
  )

  const isDescriptionOnlyStyle =
    (activeItem.features?.length ?? 0) === 0 &&
    !activeItem.functionImage?.trim() &&
    (activeItem.workflowSteps?.length ?? 0) === 0

  if (isDescriptionOnlyStyle) {
    const workflowImg = activeItem.workflowImage?.trim()
    const combinedImages =
      workflowImg && !galleryImages.includes(workflowImg)
        ? [workflowImg, ...galleryImages]
        : galleryImages
    const hasExtraBottom =
      (activeItem.keyBenefits?.length ?? 0) > 0 || (activeItem.textCards?.length ?? 0) > 0

    return (
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-4 sm:px-6 sm:py-5 flex flex-col gap-4 min-h-0">
        {descriptionParagraphs.length > 0 && (
          <div className="rounded-xl border border-slate-200/80 bg-surface/70 px-4 py-3.5 sm:px-6 sm:py-4 space-y-2 shrink-0">
            {descriptionParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[13px] sm:text-sm text-body leading-relaxed text-justify"
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {combinedImages.length === 1 ? (
          <div className="flex-1 min-h-0 flex items-center justify-center py-1">
            <div className="max-h-[240px] sm:max-h-[300px] lg:max-h-[340px] w-fit max-w-full rounded-2xl border border-slate-200/80 bg-surface/75 p-2 flex items-center justify-center overflow-hidden">
              <img
                src={combinedImages[0]}
                alt={`${activeItem.fullName} preview`}
                className="max-h-[224px] sm:max-h-[284px] lg:max-h-[324px] max-w-full w-auto h-auto object-contain rounded-xl block"
              />
            </div>
          </div>
        ) : combinedImages.length > 1 ? (
          <div className="flex-1 flex items-center justify-center min-h-0">
            <ImageDeck item={activeItem} images={combinedImages} large />
          </div>
        ) : (activeItem.listGroups?.length ?? 0) > 0 ? (
          <ListGroupsGrid groups={activeItem.listGroups ?? []} />
        ) : (activeItem.textCards?.length ?? 0) > 0 ? (
          <>
            <StepCardsRow
              cards={(activeItem.textCards ?? []).map((c) =>
                typeof c === 'string' ? { title: c } : c
              )}
            />
            {(activeItem.keyBenefits?.length ?? 0) > 0 && (
              <div className="shrink-0 flex flex-col pt-2 border-t border-slate-200/80">
                <BottomSection item={activeItem} galleryImages={[]} />
              </div>
            )}
          </>
        ) : hasExtraBottom || !hideEmptyGallery ? (
          <div className="shrink-0 flex flex-col">
            <BottomSection item={activeItem} galleryImages={[]} />
          </div>
        ) : null}
      </div>
    )
  }

  const hasBottomContent =
    (activeItem.keyBenefits?.length ?? 0) > 0 ||
    (activeItem.textCards?.length ?? 0) > 0 ||
    galleryImages.length > 0

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-3 sm:px-6 sm:py-3.5 flex flex-col gap-3 min-h-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch shrink-0">
        <FunctionSection item={activeItem} />
        <WorkflowOrImageSection item={activeItem} />
      </div>

      {(hasBottomContent || !hideEmptyGallery) && (
        <div className="shrink-0 flex flex-col pt-2 border-t border-slate-200/80">
          <BottomSection item={activeItem} galleryImages={galleryImages} />
        </div>
      )}
    </div>
  )
}
