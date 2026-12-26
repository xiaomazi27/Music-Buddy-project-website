import { useEffect, useRef, useState } from 'react'
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist'
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { reportActionStyle } from './reportActionStyle'

GlobalWorkerOptions.workerSrc = pdfWorkerUrl

export type ReadableReport = {
  stageId: string
  stageTitle: string
  filename: string
  url: string
}

function isPdfBytes(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 5 &&
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d    // -
  )
}

async function fetchValidatedPdf(file: ReadableReport, signal: AbortSignal): Promise<Uint8Array> {
  const candidates = Array.from(
    new Set([
      file.url,
      `./MusicBuddy-report/${encodeURIComponent(file.filename)}`,
      `${import.meta.env.BASE_URL}MusicBuddy-report/${file.filename}`,
    ]),
  )

  let lastReason = '无法读取报告文件。'

  for (const url of candidates) {
    try {
      const response = await fetch(url, {
        signal,
        cache: 'no-cache',
        headers: { Accept: 'application/pdf, application/octet-stream;q=0.9, */*;q=0.1' },
      })
      if (!response.ok) {
        lastReason = `文件请求失败（状态码 ${response.status}）。`
        continue
      }
      const buffer = await response.arrayBuffer()
      const bytes = new Uint8Array(buffer)
      if (isPdfBytes(bytes)) {
        return bytes
      }
      lastReason = '返回内容不是有效的 PDF 文件（可能命中了页面路由回退）。'
    } catch (err) {
      if (signal.aborted) throw err
      lastReason = '网络请求中断，未能读取 PDF 文件。'
    }
  }

  throw new Error(lastReason)
}

function PdfPageCanvas({
  pdf,
  pageNumber,
  targetWidth,
  zoom,
  onRegister,
}: {
  pdf: PDFDocumentProxy
  pageNumber: number
  targetWidth: number
  zoom: number
  onRegister: (page: number, el: HTMLDivElement | null) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [rendered, setRendered] = useState(false)

  useEffect(() => {
    let cancelled = false
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null

    async function render() {
      const page = await pdf.getPage(pageNumber)
      if (cancelled) return

      const baseViewport = page.getViewport({ scale: 1 })
      const cssScale = (targetWidth / baseViewport.width) * zoom
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      const cssViewport = page.getViewport({ scale: cssScale })
      const renderViewport = page.getViewport({ scale: cssScale * dpr })

      const canvas = canvasRef.current
      if (!canvas) return
      const context = canvas.getContext('2d')
      if (!context) return

      canvas.width = Math.floor(renderViewport.width)
      canvas.height = Math.floor(renderViewport.height)
      canvas.style.width = `${Math.floor(cssViewport.width)}px`
      canvas.style.height = `${Math.floor(cssViewport.height)}px`

      renderTask = page.render({
        canvas,
        canvasContext: context,
        viewport: renderViewport,
      })

      try {
        await renderTask.promise
        if (!cancelled) setRendered(true)
      } catch (err) {
        if (!cancelled && (err as { name?: string })?.name !== 'RenderingCancelledException') {
          throw err
        }
      }
    }

    render().catch(() => {})
    return () => {
      cancelled = true
      renderTask?.cancel()
    }
  }, [pdf, pageNumber, targetWidth, zoom])

  return (
    <div
      ref={(el) => onRegister(pageNumber, el)}
      data-pdf-page={pageNumber}
      className="mx-auto w-fit"
    >
      <div className="overflow-hidden rounded-[4px] border border-line bg-white shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
        <canvas
          ref={canvasRef}
          aria-label={`报告第 ${pageNumber} 页`}
          className={`block transition-opacity duration-150 ${rendered ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
      <p className="mt-2 text-center font-mono text-xs text-muted">第 {pageNumber} 页</p>
    </div>
  )
}

export default function PdfReaderModal({
  report,
  onClose,
}: {
  report: ReadableReport
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [numPages, setNumPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [baseWidth, setBaseWidth] = useState(760)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadSeed, setReloadSeed] = useState(0)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  useEffect(() => {
    const container = scrollAreaRef.current
    if (!container) return

    const syncWidth = () => {
      const available = Math.max(260, container.clientWidth - 40)
      setBaseWidth(Math.min(820, available))
    }

    syncWidth()
    const observer = new ResizeObserver(syncWidth)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let loadingTask: PDFDocumentLoadingTask | null = null
    let active = true

    setLoading(true)
    setError(null)
    setPdf(null)
    setNumPages(0)
    setCurrentPage(1)

    async function load() {
      const bytes = await fetchValidatedPdf(report, controller.signal)
      if (!active) return

      loadingTask = getDocument({
        data: bytes,
        useSystemFonts: true,
      })
      const doc = await loadingTask.promise
      if (!active) {
        return
      }
      setPdf(doc)
      setNumPages(doc.numPages)
      setLoading(false)
    }

    load().catch((err) => {
      if (!active || controller.signal.aborted) return
      setError(err instanceof Error ? err.message : '报告加载失败，请尝试下载查看。')
      setLoading(false)
    })

    return () => {
      active = false
      controller.abort()
      loadingTask?.destroy().catch(() => {})
    }
  }, [report, reloadSeed])

  function registerPage(pageNumber: number, el: HTMLDivElement | null) {
    if (el) pageRefs.current.set(pageNumber, el)
    else pageRefs.current.delete(pageNumber)
  }

  function jumpToPage(nextPage: number) {
    const clamped = Math.max(1, Math.min(numPages, nextPage))
    setCurrentPage(clamped)
    pageRefs.current.get(clamped)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleScroll() {
    const container = scrollAreaRef.current
    if (!container || numPages <= 1) return
    const containerTop = container.getBoundingClientRect().top
    let closestPage = 1
    let closestDistance = Number.POSITIVE_INFINITY
    pageRefs.current.forEach((el, pageNum) => {
      const distance = Math.abs(el.getBoundingClientRect().top - containerTop - 24)
      if (distance < closestDistance) {
        closestDistance = distance
        closestPage = pageNum
      }
    })
    setCurrentPage(closestPage)
  }

  const pageNumbers = Array.from({ length: numPages }, (_, i) => i + 1)

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="pdf-reader-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="fixed inset-0 m-auto h-[min(92dvh,58rem)] w-[min(95vw,62rem)] max-w-none overflow-hidden rounded-piece border border-line bg-panel p-0 text-paper shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop:bg-black/80 backdrop:backdrop-blur-xs"
    >
      <div className="flex h-full flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-card px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="shrink-0 -rotate-3 bg-[#B9C255] px-2 py-0.5 font-mono text-xs font-black text-ink">
              {report.stageId}
            </span>
            <div className="min-w-0">
              <h2 id="pdf-reader-title" className="truncate text-base leading-tight font-black sm:text-lg">
                {report.stageTitle}
              </h2>
              <p className="truncate text-xs text-muted">{report.filename}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {numPages > 0 && (
              <div className="flex items-center rounded-piece border border-line bg-ink px-1 py-0.5 text-xs font-bold">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => jumpToPage(currentPage - 1)}
                  className="min-h-8 cursor-pointer rounded-sm px-2 text-paper hover:bg-panel disabled:cursor-not-allowed disabled:opacity-40"
                >
                  上一页
                </button>
                <span className="px-2 font-mono tabular-nums text-muted">
                  {currentPage} / {numPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= numPages}
                  onClick={() => jumpToPage(currentPage + 1)}
                  className="min-h-8 cursor-pointer rounded-sm px-2 text-paper hover:bg-panel disabled:cursor-not-allowed disabled:opacity-40"
                >
                  下一页
                </button>
              </div>
            )}

            {numPages > 0 && (
              <div className="hidden items-center rounded-piece border border-line bg-ink px-1 py-0.5 text-xs font-bold sm:flex">
                <button
                  type="button"
                  aria-label="缩小页面"
                  disabled={zoom <= 0.7}
                  onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                  className="min-h-8 w-8 cursor-pointer rounded-sm text-paper hover:bg-panel disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-12 text-center font-mono tabular-nums text-muted">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  aria-label="放大页面"
                  disabled={zoom >= 1.75}
                  onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))))}
                  className="min-h-8 w-8 cursor-pointer rounded-sm text-paper hover:bg-panel disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            )}

            <a
              href={report.url}
              download={report.filename}
              className={`${reportActionStyle} gap-1.5 px-3 text-sm`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" />
              </svg>
              下载
            </a>

            <button
              type="button"
              aria-label="关闭报告阅读窗口"
              onClick={() => dialogRef.current?.close()}
              className="grid size-9 cursor-pointer place-items-center rounded-piece border border-line text-muted transition-colors hover:border-paper hover:bg-panel hover:text-paper"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </header>

        <div
          ref={scrollAreaRef}
          onScroll={handleScroll}
          className="flex-1 overflow-auto bg-[#0d0f13] px-3 py-5 sm:px-6 sm:py-7"
        >
          {loading && (
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-3 text-muted">
              <span className="size-7 animate-spin rounded-full border-2 border-line border-t-[#5798D7]" />
              <p className="text-sm">正在加载报告正文…</p>
            </div>
          )}

          {!loading && error && (
            <div className="mx-auto flex h-full min-h-[240px] max-w-md flex-col items-center justify-center gap-4 text-center">
              <p className="text-base font-bold text-paper">报告预览未能加载</p>
              <p className="text-sm leading-relaxed text-muted">{error}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setReloadSeed((n) => n + 1)}
                  className="min-h-10 cursor-pointer rounded-piece border border-line bg-card px-4 py-2 text-sm font-bold text-paper hover:border-paper"
                >
                  重新加载
                </button>
                <a
                  href={report.url}
                  download={report.filename}
                  className={`${reportActionStyle} px-4 text-sm`}
                >
                  下载
                </a>
              </div>
            </div>
          )}

          {!loading && !error && pdf && (
            <div className="space-y-6">
              {pageNumbers.map((pageNumber) => (
                <PdfPageCanvas
                  key={pageNumber}
                  pdf={pdf}
                  pageNumber={pageNumber}
                  targetWidth={baseWidth}
                  zoom={zoom}
                  onRegister={registerPage}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
