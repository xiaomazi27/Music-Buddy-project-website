import { useState } from 'react'

const POSTER_URL = 'https://sadly-give-29582748.figma.site/'

export default function Posters({ frame }: { frame: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <section aria-label="Music Buddy 品牌海报" className={frame}>
      <div className="flex min-h-12 flex-wrap items-center justify-end gap-x-3 text-sm">
        {/* Cross-origin frames can fire load even when the browser blocks the page. */}
        <span role="status" className="text-muted">
          {failed ? '海报暂时无法在这里加载。' : '海报未显示？'}
        </span>
        <a
          href={POSTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="打开完整海报（新标签页）"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-piece px-2 font-bold text-paper underline decoration-brand decoration-2 underline-offset-4 hover:bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          打开完整海报<span aria-hidden="true">↗</span>
        </a>
      </div>
      {!failed && (
        <iframe
          src={POSTER_URL}
          title="Music Buddy 品牌海报"
          allow="autoplay; fullscreen"
          onError={() => setFailed(true)}
          className="block h-[calc(100dvh-124px)] min-h-80 w-full border-0 bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        />
      )}
    </section>
  )
}
