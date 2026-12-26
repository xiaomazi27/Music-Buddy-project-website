import { useEffect, useRef } from 'react'

const VIDEO_URL =
  'https://player.bilibili.com/player.html?bvid=BV1UtUxzfE18&autoplay=0&danmaku=0&poster=1'

export default function Video({ frame }: { frame: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const iframe = iframeRef.current
    return () => {
      if (iframe) {
        iframe.src = 'about:blank'
      }
    }
  }, [])

  return (
    <section aria-labelledby="video-title" className={`${frame} relative isolate py-8 sm:py-11 lg:pb-16`}>
      <svg aria-hidden="true" className="pointer-events-none absolute size-0">
        <defs>
          <filter id="video-rough" x="-12%" y="-15%" width="124%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency=".14" numOctaves="2" seed="29" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="video-grain">
            <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="9" />
            <feColorMatrix type="matrix" values="0 0 0 0 .92 0 0 0 0 .9 0 0 0 0 .84 0 0 0 1.4 -.55" />
          </filter>
        </defs>
      </svg>

      <header className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-4 sm:mb-8 sm:pb-5">
        <h1
          id="video-title"
          className="relative w-fit pb-2.5 text-[clamp(1.85rem,4.2vw,3.15rem)] leading-none font-black tracking-[-.05em]"
        >
          原型视频
          <svg
            aria-hidden="true"
            viewBox="0 0 310 17"
            preserveAspectRatio="none"
            className="absolute -bottom-1 left-0 h-[.18em] w-[98%] overflow-visible text-brand"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            filter="url(#video-rough)"
          >
            <path d="M2 11Q132 0 307 7M20 15q125-7 235-5" strokeWidth="3.5" />
          </svg>
        </h1>

        <svg
          aria-hidden="true"
          viewBox="0 0 130 92"
          className="h-11 w-16 shrink-0 -rotate-4 overflow-visible sm:h-14 sm:w-20"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#video-rough)"
        >
          <path d="M56 26 39 10m26 16 20-12" stroke="#F2F0E9" strokeWidth="2.8" />
          <circle cx="37" cy="9" r="3" fill="#315BFF" stroke="#F2F0E9" strokeWidth="1.6" />
          <circle cx="87" cy="13" r="3" fill="#D9F05B" stroke="#F2F0E9" strokeWidth="1.6" />
          <rect x="20" y="27" width="84" height="50" rx="10" stroke="#315BFF" strokeWidth="3.4" />
          <rect x="29" y="35" width="50" height="34" rx="5" stroke="#F2F0E9" strokeWidth="2.2" />
          <path d="m49 45 12 7-12 7V45Z" fill="#D9F05B" />
          <circle cx="91" cy="43" r="3.2" stroke="#F2F0E9" strokeWidth="2" />
          <circle cx="91" cy="54" r="3.2" stroke="#F2F0E9" strokeWidth="2" />
          <path d="M87 64h9M32 77l-4 9m58-9 5 9" stroke="#F2F0E9" strokeWidth="2.4" />
        </svg>
      </header>

      <div className="mx-auto w-full max-w-[900px]">
        {/* 顶部手绘 V 形天线 */}
        <div aria-hidden="true" className="relative z-1 -mb-1 flex justify-center">
          <svg
            viewBox="0 0 300 76"
            className="h-11 w-48 overflow-visible sm:h-15 sm:w-64"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#video-rough)"
          >
            {/* 左侧天线及叠线 */}
            <path d="M145 71 96 15M149 70 100 18" stroke="#F2F0E9" strokeWidth="2.6" />
            <path d="M147 71 98 16" stroke="#315BFF" strokeWidth="1.5" opacity="0.85" />
            <circle cx="96" cy="14" r="5" fill="#315BFF" stroke="#F2F0E9" strokeWidth="2.2" />

            {/* 右侧天线及叠线 */}
            <path d="M153 71 210 10M150 70 205 15" stroke="#F2F0E9" strokeWidth="2.6" />
            <path d="M152 71 208 12" stroke="#315BFF" strokeWidth="1.5" opacity="0.85" />
            <circle cx="211" cy="10" r="5" fill="#D9F05B" stroke="#08090B" strokeWidth="2" />

            {/* 天线信号微弧 */}
            <path d="M225 14c7 4 9 11 6 19m7-24c10 6 12 16 8 27" stroke="#D9F05B" strokeWidth="2" opacity="0.8" />
            <path d="M80 18c-6 5-7 11-4 17" stroke="#315BFF" strokeWidth="2" opacity="0.85" />

            {/* 天线弧形底座 */}
            <path d="M126 73c6-13 42-13 48 0Z" fill="#17191D" stroke="#F2F0E9" strokeWidth="2.4" />
          </svg>
        </div>

        {/* 手绘电视机机身 */}
        <div className="relative isolate rounded-[18px_22px_16px_20px] bg-card p-3.5 shadow-[7px_9px_0_#1b2a66] sm:p-5 md:p-6">
          {/* 机身纸感颗粒底纹 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 580"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 -z-10 size-full overflow-hidden rounded-[inherit]"
          >
            <rect width="900" height="580" filter="url(#video-grain)" opacity="0.16" />
          </svg>

          {/* 电视机外框多重手绘速写描边 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 920 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -inset-1.5 z-10 size-[calc(100%+12px)] overflow-visible"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#video-rough)"
          >
            {/* 品牌蓝套色错位线 */}
            <path
              d="M20 26C255 15 655 16 901 23c7 185 8 360 1 550-245 9-640 8-884 1-7-176-5-365 2-548Z"
              stroke="#315BFF"
              strokeWidth="2.8"
              opacity="0.88"
            />
            {/* 主手绘米白外框 */}
            <path
              d="M14 21C260 12 650 11 904 19c6 180 4 374-2 556-252 10-638 11-889 2-5-182-6-374 1-556Z"
              stroke="#F2F0E9"
              strokeWidth="3.2"
            />
            {/* 轻松叠画的二次速写线 */}
            <path
              d="M18 16C240 20 672 14 908 24M907 20c-4 176 3 368-5 554M904 579C660 584 265 588 12 576M10 578c3-184-2-366 6-559"
              stroke="#F2F0E9"
              strokeWidth="1.5"
              opacity="0.58"
            />
          </svg>

          {/* 16:9 B 站播放器屏幕 */}
          <div className="relative overflow-hidden rounded-[8px] border-2 border-paper/80 bg-ink shadow-[inset_0_0_0_2px_#08090B]">
            <div className="relative aspect-video w-full">
              <iframe
                ref={iframeRef}
                src={VIDEO_URL}
                title="Music Buddy 概念视频"
                className="block size-full border-0 bg-ink"
                scrolling="no"
                allow="fullscreen; autoplay; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          {/* 电视底部手绘旋钮与扬声器装饰条 */}
          <div aria-hidden="true" className="mt-3 flex items-center justify-between gap-4 px-1 sm:mt-4 sm:px-2">
            {/* 左侧通电微光指示灯 */}
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full border border-ink bg-acid shadow-[0_0_8px_rgba(217,240,91,0.55)]" />
              <svg viewBox="0 0 64 14" className="h-3.5 w-14 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" filter="url(#video-rough)">
                <path d="M4 3v8M12 3v8M20 3v8M28 3v8M36 3v8" />
              </svg>
            </div>

            {/* 中央手绘旋钮与圆点（呼应参考图 1） */}
            <svg
              viewBox="0 0 180 28"
              className="h-6 w-36 overflow-visible sm:h-7 sm:w-44"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#video-rough)"
            >
              <circle cx="24" cy="14" r="9.5" fill="#111317" stroke="#F2F0E9" strokeWidth="2.3" />
              <path d="M24 14l4-5" stroke="#315BFF" strokeWidth="2.4" />
              <circle cx="54" cy="14" r="9.5" fill="#315BFF" fillOpacity="0.22" stroke="#F2F0E9" strokeWidth="2.3" />
              <circle cx="54" cy="14" r="4" stroke="#D9F05B" strokeWidth="2" />
              <circle cx="84" cy="14" r="4.5" fill="#315BFF" stroke="#F2F0E9" strokeWidth="1.8" />
              <circle cx="104" cy="14" r="4" fill="#111317" stroke="#F2F0E9" strokeWidth="1.8" />
              <circle cx="123" cy="14" r="3.5" fill="#111317" stroke="#F2F0E9" strokeWidth="1.8" />
              <circle cx="141" cy="14" r="3" fill="#D9F05B" stroke="#08090B" strokeWidth="1.4" />
            </svg>

            {/* 右侧手绘扬声器格栅 */}
            <svg viewBox="0 0 64 16" className="hidden h-4 w-15 text-paper/65 sm:block" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" filter="url(#video-rough)">
              <path d="M4 3h54M8 8h50M4 13h54" />
            </svg>
          </div>
        </div>

        {/* 电视底部支架横梁与双斜腿（呼应参考图 1） */}
        <div aria-hidden="true" className="-mt-0.5 flex justify-center">
          <svg
            viewBox="0 0 860 92"
            className="h-14 w-[92%] overflow-visible sm:h-20"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#video-rough)"
          >
            {/* 底座横梁 */}
            <path
              d="M116 6 744 4 748 27 110 30Z"
              fill="#17191D"
              stroke="#F2F0E9"
              strokeWidth="2.6"
            />
            <path d="M122 14h616M114 24h632" stroke="#315BFF" strokeWidth="1.8" opacity="0.7" />

            {/* 左侧手绘斜腿 */}
            <path d="M236 28 184 86M247 28 193 84" stroke="#F2F0E9" strokeWidth="3.2" />
            <path d="M242 29 189 85" stroke="#315BFF" strokeWidth="1.8" opacity="0.85" />

            {/* 右侧手绘斜腿 */}
            <path d="M620 26 672 86M610 27 663 85" stroke="#F2F0E9" strokeWidth="3.2" />
            <path d="M615 27 668 85" stroke="#315BFF" strokeWidth="1.8" opacity="0.85" />
          </svg>
        </div>
      </div>
    </section>
  )
}
