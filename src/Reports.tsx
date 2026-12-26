import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import type { ReadableReport } from './PdfReaderModal'
import { reportActionStyle } from './reportActionStyle'
import a1ReportUrl from './assets/a1-idea-music-buddy.pdf?url'
import a2ResearchReportUrl from './assets/a2-user-research-report.pdf?url'
import a2ResearchSlidesUrl from './assets/a2-user-research-slides.pdf?url'
import a3PovSlidesUrl from './assets/a3-pov-hmw-slides.pdf?url'
import a4PrototypeReportUrl from './assets/a4-low-fidelity-report.pdf?url'
import a4PrototypeSlidesUrl from './assets/a4-low-fidelity-slides.pdf?url'
import a5EvaluationReportUrl from './assets/a5-usability-evaluation-report.pdf?url'
import a5EvaluationSlidesUrl from './assets/a5-usability-evaluation-slides.pdf?url'
import a6PrototypeReportUrl from './assets/a6-high-fidelity-report.pdf?url'
import a6PrototypeSlidesUrl from './assets/a6-high-fidelity-slides.pdf?url'
import a6PrdUrl from './assets/a6-product-requirements.pdf?url'
import a7EvaluationUrl from './assets/a7-heuristic-evaluation.pdf?url'
import a8ApkUrl from './assets/a8-apk-install.txt?url&inline'
import a8ApkText from './assets/a8-apk-install.txt?raw'

const PdfReaderModal = lazy(() => import('./PdfReaderModal'))

type DocTone = 'blue' | 'green' | 'mist'
type StageFile = { filename: string; url: string; text?: string }
type ReportPreview = ReadableReport & Pick<StageFile, 'text'>
type StageDoc = {
  id: string
  label: string
  tone: DocTone
  file?: StageFile
}
type Stage = {
  id: string
  title: string
  detail?: string
  docs: readonly StageDoc[]
}

const stages: readonly Stage[] = [
  {
    id: 'A1',
    title: 'idea',
    docs: [{ id: 'pdf', label: '报告', tone: 'blue', file: { filename: 'A1-idea-音乐Buddy.pdf', url: a1ReportUrl } }],
  },
  {
    id: 'A2',
    title: '用户调研',
    docs: [
      { id: 'pdf', label: '报告', tone: 'blue', file: { filename: 'A2-音乐Buddy调研报告.pdf', url: a2ResearchReportUrl } },
      { id: 'ppt', label: 'PPT', tone: 'green', file: { filename: 'A2-音乐Buddy调研汇报演示.pdf', url: a2ResearchSlidesUrl } },
    ],
  },
  {
    id: 'A3',
    title: '观点定义',
    detail: '（POV-HMW 构思）',
    docs: [{ id: 'ppt', label: 'PPT', tone: 'green', file: { filename: 'A3-音乐Buddy-观点定义POV&HMW.pdf', url: a3PovSlidesUrl } }],
  },
  {
    id: 'A4',
    title: '低保真原型设计',
    docs: [
      { id: 'pdf', label: '报告', tone: 'blue', file: { filename: '音乐Buddy原型设计报告2.0.pdf', url: a4PrototypeReportUrl } },
      { id: 'ppt', label: 'PPT', tone: 'green', file: { filename: 'A4-音乐Buddy-低保真设计汇报PPT.pdf', url: a4PrototypeSlidesUrl } },
    ],
  },
  {
    id: 'A5',
    title: '初步可用性测试',
    docs: [
      { id: 'pdf', label: '报告', tone: 'blue', file: { filename: 'A5-音乐Buddy-用户评估报告2.0.pdf', url: a5EvaluationReportUrl } },
      { id: 'ppt', label: 'PPT', tone: 'green', file: { filename: 'A5-音乐Buddy-用户评估汇报PPT.pdf', url: a5EvaluationSlidesUrl } },
    ],
  },
  {
    id: 'A6',
    title: '高保真原型制作',
    docs: [
      { id: 'pdf', label: '报告', tone: 'blue', file: { filename: 'A6-音乐Buddy-高保真原型报告.pdf', url: a6PrototypeReportUrl } },
      { id: 'ppt', label: 'PPT', tone: 'green', file: { filename: 'A6-音乐Buddy-高保真原型汇报PPT.pdf', url: a6PrototypeSlidesUrl } },
      { id: 'prd', label: 'PRD文档', tone: 'mist', file: { filename: 'A6-音乐Buddy-PRD产品需求文档.pdf', url: a6PrdUrl } },
    ],
  },
  {
    id: 'A7',
    title: '启发式评估',
    docs: [{ id: 'eval', label: '启发式评估结果', tone: 'blue', file: { filename: 'A7-音乐Buddy启发式评估结果.pdf', url: a7EvaluationUrl } }],
  },
  {
    id: 'A8',
    title: '程序开发',
    docs: [{
      id: 'apk',
      label: 'APK安装包获取',
      tone: 'blue',
      file: { filename: 'Music Buddy-APK安装包获取.txt', url: a8ApkUrl, text: a8ApkText },
    }],
  },
]

type Notice = { stage: Stage['id']; message: string }

const toneFill: Record<DocTone, string> = {
  blue: 'bg-[#5798D7]',
  green: 'bg-[#B9C255]',
  mist: 'bg-[#C7DCEB]',
}

const docActionBtn = `${reportActionStyle} w-[3.25rem] max-w-[calc(50%-2px)] text-sm`

function DocIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h8l4 4v14H6V3Zm8 0v5h4m-9 4h6m-6 4h5" />
  </svg>
}

function Stamp({ index }: { index: number }) {
  const sketches = [
    'm25 5 4 13 14 1-11 9 4 14-12-8-12 8 4-14-10-9 14-1Z',
    'M17 36 15 11l20-4 2 24m-20 5c-4-5-13-1-11 4 2 4 12 0 11-4Zm20-5c-4-4-13 0-11 4 2 5 12 1 11-4ZM16 17l19-4',
    'M44 25C44 9 28 2 15 9S3 32 16 38c12 5 26-6 21-17-4-9-17-10-21-1s10 14 13 5c2-4-5-7-7-3',
    'M25 5c0 13 6 18 17 19-12 1-16 6-17 19-1-13-6-17-17-19 11-2 16-7 17-19ZM40 8l-4 7M7 9l6 6',
  ]
  return <svg aria-hidden="true" viewBox="0 0 50 48" className="size-9 overflow-visible sm:size-10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" filter="url(#report-rough)">
    <path d={sketches[index % sketches.length]} />
  </svg>
}

function getCardPlacement(count: number, docIndex: number, tone: DocTone): string {
  if (count === 1) {
    return `top-[1.5rem] left-[18%] w-[64%] ${tone === 'green' ? 'rotate-2' : '-rotate-2'}`
  }
  if (count === 2) {
    return docIndex === 0
      ? 'top-[1.55rem] left-[6%] w-[47%] -rotate-5'
      : 'top-[1.55rem] right-[5%] w-[47%] rotate-5'
  }
  if (docIndex === 0) return 'top-[1.85rem] left-[1%] w-[33%] -rotate-4'
  if (docIndex === 1) return 'top-[1.1rem] left-[33.5%] w-[33%] -rotate-1'
  return 'top-[1.85rem] right-[1%] w-[33%] rotate-4'
}

function Folder({ stage, index, notice, onNotice, onPreview }: {
  stage: Stage
  index: number
  notice: Notice | null
  onNotice: (value: Notice | null) => void
  onPreview: (report: ReportPreview, returnFocusTo: HTMLElement | null) => void
}) {
  const activeNotice = notice?.stage === stage.id ? notice : null
  const title = `${stage.id}-${stage.title}${stage.detail ?? ''}`
  const count = stage.docs.length

  return <li className="min-w-0">
    <article aria-labelledby={`report-${stage.id}`} className={`relative isolate mx-auto h-[256px] max-w-[24rem] sm:h-[268px] ${activeNotice ? 'z-10' : ''}`} onKeyDown={(event) => {
      if (event.key === 'Escape' && activeNotice) {
        event.stopPropagation()
        onNotice(null)
      }
    }}>
      <svg aria-hidden="true" viewBox="0 0 300 185" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[82%] w-full overflow-visible">
        <defs>
          <clipPath id={`back-${stage.id}`}><path d="M4 45Q4 27 21 27H153Q166 27 175 15L181 8Q186 3 197 3H274Q295 3 296 22V159Q296 179 277 180H22Q4 180 4 162Z" /></clipPath>
        </defs>
        <path d="M4 45Q4 27 21 27H153Q166 27 175 15L181 8Q186 3 197 3H274Q295 3 296 22V159Q296 179 277 180H22Q4 180 4 162Z" fill="#E6DFB5" stroke="#08090B" strokeWidth="2" />
        <rect width="300" height="185" clipPath={`url(#back-${stage.id})`} filter="url(#report-grain)" opacity=".28" />
        <path d="M15 45Q16 37 26 37h130q14 0 25-15l8-9q4-3 11-3h72" fill="none" stroke="#08090B" strokeWidth="1.5" opacity=".45" filter="url(#report-rough)" />
      </svg>

      {stage.docs.map((doc, docIndex) => {
        const placement = getCardPlacement(count, docIndex, doc.tone)
        const usesShortTagStyle = doc.id === 'pdf' || /^[A-Z0-9]+$/.test(doc.label)
        const zBase = count === 3 && docIndex === 1 ? 'z-3' : 'z-2'
        const file = doc.file

        return (
          <div
            key={doc.id}
            role="group"
            aria-label={`${title} · ${doc.label}`}
            data-report-control
            className={`group absolute h-[7.25rem] rounded-t-[4px] ${placement} ${zBase} hover:z-4 focus-within:z-4`}
          >
            <div className={`absolute inset-0 rounded-t-[4px] border-2 border-ink bg-[#E6F1FA] motion-safe:transition-transform motion-safe:duration-200 group-hover:-translate-y-3 group-focus-within:-translate-y-3 ${count === 3 ? 'p-0.5' : 'p-1'}`}>
              <div className={`flex h-full flex-col rounded-t-[2px] border border-ink/60 pt-1.5 text-ink ${count === 3 ? 'px-0.5' : 'px-1.5'} ${toneFill[doc.tone]}`}>
                <div className="flex items-center justify-between gap-1">
                  <span className={`truncate leading-tight font-black ${usesShortTagStyle ? 'font-mono text-[15px] tracking-[-.04em]' : count === 3 ? 'text-xs tracking-tight' : 'text-[13px] tracking-tight'}`}>
                    {doc.label}
                  </span>
                  {count < 3 && <DocIcon />}
                </div>

                <div className={`mt-1.5 flex items-center justify-center ${count === 3 ? 'gap-0.5' : 'gap-1'}`}>
                  {file ? (
                    <>
                      <button
                        type="button"
                        aria-label={`预览 ${title} ${doc.label}`}
                        onClick={(event) => {
                          onNotice(null)
                          onPreview(
                            {
                              stageId: stage.id,
                              stageTitle: title,
                              ...file,
                            },
                            event.currentTarget,
                          )
                        }}
                        className={docActionBtn}
                      >
                        预览
                      </button>
                      <a
                        href={file.url}
                        download={file.filename}
                        aria-label={`下载 ${title} ${doc.label}（${file.text === undefined ? 'PDF' : 'TXT'}）`}
                        onClick={() => onNotice(null)}
                        className={docActionBtn}
                      >
                        下载
                      </a>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        aria-label={`预览 ${title} ${doc.label}`}
                        onClick={() => onNotice({ stage: stage.id, message: `${doc.label} 尚未上传，暂不能预览。` })}
                        className={docActionBtn}
                      >
                        预览
                      </button>
                      <button
                        type="button"
                        aria-label={`下载 ${title} ${doc.label}`}
                        onClick={() => onNotice({ stage: stage.id, message: `${doc.label} 尚未上传，暂不能下载。` })}
                        className={docActionBtn}
                      >
                        下载
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-5 h-[51%] text-ink">
        <svg aria-hidden="true" viewBox="0 0 300 145" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible drop-shadow-[3px_5px_0_#292b32]">
          <defs>
            <clipPath id={`cover-${stage.id}`}><path d="M4 23Q4 7 20 7H89Q100 7 108 16L119 27H298V124Q298 140 282 140H20Q4 140 4 124Z" /></clipPath>
          </defs>
          <path d="M4 23Q4 7 20 7H89Q100 7 108 16L119 27H298V124Q298 140 282 140H20Q4 140 4 124Z" fill="#E6F1FA" stroke="#08090B" strokeWidth="2" />
          <rect width="300" height="145" clipPath={`url(#cover-${stage.id})`} filter="url(#report-grain)" opacity=".42" />
          <path d="M13 37V24q0-8 10-8h43m222 95v12q0 8-9 8h-34" stroke="#08090B" strokeWidth="1.2" opacity=".5" fill="none" filter="url(#report-rough)" />
        </svg>
        <div className="absolute inset-x-[9%] top-[28%] bottom-[12%] flex items-center gap-2">
          <h2 id={`report-${stage.id}`} className="min-w-0 grow leading-tight font-black">
            <span className="mb-1.5 block w-fit -rotate-3 bg-[#B9C255] px-1.5 py-0.5 font-mono text-sm leading-none tracking-tight">{stage.id}<span className="sr-only">-</span></span>
            <span className="block text-[clamp(1rem,1.55vw,1.35rem)]">{stage.title}</span>
            {stage.detail && <span className="mt-1 block text-sm font-semibold">{stage.detail}</span>}
          </h2>
          <span className={`shrink-0 ${index % 2 === 0 ? 'text-[#5798D7]' : 'text-ink'}`}><Stamp index={index} /></span>
        </div>
      </div>

      {activeNotice && (
        <div
          role="status"
          data-report-control
          className="absolute inset-x-[6%] bottom-3 z-6 flex items-center justify-between gap-2 rounded-piece border border-line bg-card px-3 py-2 text-xs font-medium text-paper shadow-[3px_5px_0_#08090B]"
        >
          <span>{activeNotice.message}</span>
          <button
            type="button"
            aria-label="关闭提示"
            onClick={() => onNotice(null)}
            className="shrink-0 cursor-pointer rounded-sm px-1 text-muted hover:text-paper"
          >
            ×
          </button>
        </div>
      )}
    </article>
  </li>
}

function TextReportModal({ report, onClose }: { report: ReportPreview; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="text-report-title"
      onClose={onClose}
      className="fixed inset-0 m-auto max-h-[85dvh] w-[min(92vw,42rem)] max-w-none overflow-auto rounded-piece border border-line bg-panel text-paper backdrop:bg-black/75"
    >
      <div className="p-4 sm:p-6">
        <header className="flex items-start justify-between gap-3">
          <h2 id="text-report-title" className="min-w-0 self-center text-lg font-black [overflow-wrap:anywhere]">{report.filename}</h2>
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 shrink-0 cursor-pointer rounded-piece px-3 text-sm font-bold hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper">
            关闭
          </button>
        </header>
        <pre className="mt-4 rounded-piece border border-line bg-ink p-4 text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">{report.text}</pre>
      </div>
    </dialog>
  )
}

export default function Reports({ frame }: { frame: string }) {
  const [notice, setNotice] = useState<Notice | null>(null)
  const [previewing, setPreviewing] = useState<ReportPreview | null>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)

  function openPreview(report: ReportPreview, triggerEl: HTMLElement | null) {
    returnFocusRef.current = triggerEl
    setPreviewing(report)
  }

  function closePreview() {
    setPreviewing(null)
    requestAnimationFrame(() => {
      returnFocusRef.current?.focus()
    })
  }

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Element && !event.target.closest('[data-report-control]')) setNotice(null)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])

  return <section aria-labelledby="reports-title" className={`${frame} py-12 sm:py-16 lg:pb-20`}>
    <svg aria-hidden="true" className="pointer-events-none absolute size-0">
      <defs>
        <filter id="report-rough" x="-12%" y="-15%" width="124%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".18" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="report-grain">
          <feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="3" seed="6" />
          <feColorMatrix type="matrix" values="0 0 0 0 .12 0 0 0 0 .105 0 0 0 0 .085 0 0 0 1.8 -.72" />
        </filter>
      </defs>
    </svg>
    <header className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-6 sm:mb-7 sm:pb-8">
      <h1 id="reports-title" className="relative w-fit pb-3 text-[clamp(2.55rem,7.5vw,6rem)] leading-none font-black tracking-[-.06em]">
        阶段报告
        <svg aria-hidden="true" viewBox="0 0 310 17" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[.16em] w-[98%] overflow-visible text-brand" fill="none" stroke="currentColor" strokeLinecap="round" filter="url(#report-rough)">
          <path d="M2 11Q132 0 307 7M20 15q125-7 235-5" strokeWidth="3.5" />
        </svg>
      </h1>
      <svg aria-hidden="true" viewBox="0 0 158 90" className="h-14 w-21 shrink-0 -rotate-8 overflow-visible sm:h-23 sm:w-36" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#report-rough)">
        <path d="M19 35 22 18l39 2 9 11 59-2-1 44-108 3Z" stroke="#315BFF" strokeWidth="3.6" />
        <path d="m20 75 12-34 64 1 10-10 37 1-14 42-109 3M40 54l44-2m-48 11 31-1" stroke="#D9F05B" strokeWidth="3.2" />
        <path d="m115 15 6-11m5 17 15-7m-128 43-9 4" stroke="#F2F0E9" strokeWidth="2.2" />
      </svg>
    </header>

    <ol className="grid grid-cols-1 gap-x-5 gap-y-3 min-[540px]:grid-cols-2 md:gap-y-5 lg:grid-cols-4 xl:gap-x-7">
      {stages.map((stage, index) => (
        <Folder
          key={stage.id}
          stage={stage}
          index={index}
          notice={notice}
          onNotice={setNotice}
          onPreview={openPreview}
        />
      ))}
    </ol>
    {previewing && (previewing.text !== undefined ? (
      <TextReportModal report={previewing} onClose={closePreview} />
    ) : (
      <Suspense fallback={null}>
        <PdfReaderModal report={previewing} onClose={closePreview} />
      </Suspense>
    ))}
  </section>
}
