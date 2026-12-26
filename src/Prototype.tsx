import { useEffect, useRef, useState } from 'react'

const PROTOTYPE_URL = 'https://hug-clump-54858553.figma.site'
const NATIVE_WIDTH = 393
const NATIVE_HEIGHT = 864

function GuitarBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[44%] left-[calc(50%+235px)] -z-10 hidden h-[min(78%,490px)] w-[min(340px,calc(50%-240px))] -translate-y-1/2 items-center justify-center overflow-visible md:flex lg:left-[calc(50%+265px)] lg:w-[min(360px,calc(50%-270px))] [mask-image:radial-gradient(ellipse_88%_88%_at_50%_50%,black_64%,transparent_100%)]"
    >
      <svg
        viewBox="145 30 345 535"
        className="h-full w-auto max-w-full opacity-[0.26]"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#proto-rough)"
      >
        <g transform="rotate(14 320 350)">
          {/* 星形电吉他琴身 */}
          <path
            d="M312 318 354 388 446 392 374 446 404 534 320 482 230 540 264 450 186 396 276 390Z"
            fill="#315BFF"
            fillOpacity="0.16"
            stroke="#F2F0E9"
            strokeWidth="4.2"
          />
          {/* 内部星形护板轮廓 */}
          <path
            d="M314 360 338 403 392 406 350 439 366 490 319 460 268 492 287 440 244 409 296 405Z"
            stroke="#D9F05B"
            strokeWidth="2.8"
            strokeOpacity="0.72"
          />
          {/* 琴身旋钮点 */}
          <circle cx="242" cy="508" r="4.5" stroke="#F2F0E9" strokeWidth="2.2" />
          <circle cx="261" cy="496" r="4.5" stroke="#F2F0E9" strokeWidth="2.2" />

          {/* 琴颈与指板 */}
          <path
            d="M299 102 331 102 339 434 299 434Z"
            fill="#08090B"
            fillOpacity="0.6"
            stroke="#F2F0E9"
            strokeWidth="3.6"
          />
          {/* 品丝 */}
          {[126, 148, 170, 192, 214, 236, 258, 280, 302, 324, 346, 368, 390, 412].map((y) => (
            <path key={y} d={`M301 ${y}h35`} stroke="#F2F0E9" strokeWidth="1.6" strokeOpacity="0.68" />
          ))}
          {/* 琴弦 */}
          <path
            d="M308 102 308 456M315 102 316 456M322 102 324 456M329 102 332 456"
            stroke="#315BFF"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />
          {/* 琴桥拾音器 */}
          <rect x="298" y="434" width="42" height="24" rx="2" stroke="#F2F0E9" strokeWidth="3" />

          {/* 琴头与弦钮 */}
          <path
            d="M292 48 338 48 331 102 299 102Z"
            fill="#315BFF"
            fillOpacity="0.2"
            stroke="#F2F0E9"
            strokeWidth="3.8"
          />
          <path
            d="M294 61h-12M296 76h-12M298 91h-11M336 61h12M334 76h12M332 91h11"
            stroke="#F2F0E9"
            strokeWidth="3"
          />
          <circle cx="279" cy="61" r="3" fill="#F2F0E9" />
          <circle cx="281" cy="76" r="3" fill="#F2F0E9" />
          <circle cx="284" cy="91" r="3" fill="#F2F0E9" />
          <circle cx="351" cy="61" r="3" fill="#F2F0E9" />
          <circle cx="349" cy="76" r="3" fill="#F2F0E9" />
          <circle cx="346" cy="91" r="3" fill="#F2F0E9" />

          {/* 克制的零星手绘星星、波浪和放射短线 */}
          <path d="m242 222 6 14 15-2-11 10 4 14-14-7-12 8 3-14-11-9 15-1Z" stroke="#D9F05B" strokeWidth="2.4" strokeOpacity="0.7" />
          <path d="m384 134 5 12 14-2-10 9 4 13-12-7-11 8 3-13-10-8 14-1Z" stroke="#315BFF" strokeWidth="2.6" strokeOpacity="0.85" />
          <path d="M360 282c12-16 26-10 18 6-6 11 10 14 24 0 10-10 16-20 12-28" stroke="#D9F05B" strokeWidth="2.2" strokeOpacity="0.6" />
          <path
            d="m164 468 24-12m-12 30 30-16m232-54 28-6m-18 32 34 6m-224-168-14-10m170-128 8-14"
            stroke="#F2F0E9"
            strokeWidth="2.2"
            strokeOpacity="0.58"
          />
        </g>
      </svg>
    </div>
  )
}

export default function Prototype({ frame }: { frame: string }) {
  const [started, setStarted] = useState(false)
  const [scale, setScale] = useState(1)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = screenRef.current
    if (!node) return

    const updateScale = () => {
      const width = node.clientWidth
      if (width > 0) setScale(width / NATIVE_WIDTH)
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  function handleStart() {
    setStarted(true)
    requestAnimationFrame(() => {
      iframeRef.current?.focus()
    })
  }

  return <section aria-labelledby="prototype-title" className={`${frame} relative isolate pt-3 pb-5 sm:pt-4 sm:pb-6`}>
    <svg aria-hidden="true" className="pointer-events-none absolute size-0">
      <defs>
        <filter id="proto-rough" x="-12%" y="-15%" width="124%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".16" numOctaves="2" seed="19" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>

    <header className="mb-3 flex items-center justify-between gap-4 border-b border-line pb-2.5 sm:mb-4 sm:pb-3">
      <h1 id="prototype-title" className="relative w-fit pb-2 text-[clamp(1.45rem,2.4vw,2rem)] leading-none font-black tracking-[-.04em]">
        交互原型
        <svg aria-hidden="true" viewBox="0 0 310 17" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[.16em] w-[98%] overflow-visible text-brand" fill="none" stroke="currentColor" strokeLinecap="round" filter="url(#proto-rough)">
          <path d="M2 11Q132 0 307 7M20 15q125-7 235-5" strokeWidth="3.5" />
        </svg>
      </h1>
      <svg aria-hidden="true" viewBox="0 0 144 92" className="h-8 w-12 shrink-0 rotate-3 overflow-visible sm:h-10 sm:w-16" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#proto-rough)">
        <rect x="44" y="10" width="52" height="74" rx="11" stroke="#315BFF" strokeWidth="3.4" />
        <path d="M62 19h16M55 44c6-9 12-9 18 0s12 9 18 0" stroke="#D9F05B" strokeWidth="3" />
        <path d="M64 73h12M23 36l8 5-7 7m96-14-7 6 8 6" stroke="#F2F0E9" strokeWidth="2.4" />
      </svg>
    </header>

    <div className="relative mx-auto flex justify-center">
      <GuitarBackdrop />

      <svg aria-hidden="true" viewBox="0 0 120 150" className="pointer-events-none absolute top-[18%] left-[max(0px,calc(50%-330px))] hidden w-24 -rotate-6 overflow-visible text-brand md:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" filter="url(#proto-rough)">
        <path d="M35 88 32 34l44-9 3 52m-44 11c-6-9-23-5-21 6 3 10 23 4 21-6Zm44-11c-6-9-22-5-20 6 2 9 22 4 20-6ZM34 49l42-8" strokeWidth="3.2" />
        <path d="M18 124c28-6 58 2 84-8m-12-9 14 8-11 11" stroke="#D9F05B" strokeWidth="2.6" />
      </svg>

      <svg aria-hidden="true" viewBox="0 0 120 150" className="pointer-events-none absolute bottom-[4%] left-[calc(50%+190px)] hidden w-20 rotate-6 overflow-visible text-acid lg:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" filter="url(#proto-rough)">
        <path d="m62 16 8 24 26-4-18 17 11 23-26-10-20 14 6-25-21-14 26-1Z" strokeWidth="3.2" />
        <path d="M98 106c-17 13-39 16-66 13m10-9-13 9 11 11" stroke="#315BFF" strokeWidth="2.6" />
      </svg>

      <div className="relative w-full max-w-[409px] rounded-[38px] border-2 border-paper/20 bg-card p-2 shadow-[6px_8px_0_#2c2e35] sm:w-fit sm:rounded-[42px]">
        <div
          ref={screenRef}
          className="relative aspect-[393/864] w-full overflow-hidden rounded-[30px] bg-[#032f3c] ring-1 ring-ink sm:h-[min(864px,max(420px,calc(100dvh-182px)))] sm:w-auto sm:rounded-[34px]"
        >
          <iframe
            ref={iframeRef}
            src={PROTOTYPE_URL}
            title="Music Buddy 高保真交互原型"
            width={NATIVE_WIDTH}
            height={NATIVE_HEIGHT}
            style={{
              width: `${NATIVE_WIDTH}px`,
              height: `${NATIVE_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="absolute top-0 left-0 block border-0 bg-[#fbfcf8]"
            allow="autoplay; clipboard-write"
          />

          {!started && (
            <div className="absolute inset-0 z-10 flex items-end justify-center bg-gradient-to-t from-ink/75 via-ink/15 to-transparent p-5 pb-10">
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-brand px-7 py-2.5 text-sm font-black tracking-[.06em] text-paper shadow-[4px_5px_0_#08090B] transition-[transform,background-color,color] hover:-translate-y-0.5 hover:bg-acid hover:text-ink focus-visible:outline-acid active:translate-y-0 sm:text-base"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 fill-current">
                  <path d="M7.5 5.25 18.75 12 7.5 18.75V5.25Z" />
                </svg>
                开始体验
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  </section>
}
