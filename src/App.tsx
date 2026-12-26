import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import catLogo from './assets/music-buddy-cat.webp?inline'
import Team from './Team'
import Reports from './Reports'
import Prototype from './Prototype'
import Video from './Video'
import Posters from './Posters'

const frame = 'mx-auto w-full max-w-edition px-6 sm:px-10 lg:px-12'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-piece border px-5 py-2.5 text-sm font-bold transition-colors'
const secondary = `${button} border-[#41434a] text-paper hover:border-paper hover:bg-panel`
const navLabel = 'font-nav text-xl leading-none font-bold tracking-[.06em] whitespace-nowrap'
const navLink = 'relative flex min-h-11 items-center px-2 text-muted hover:text-paper aria-[current=page]:text-paper aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-brand lg:px-3'
const mobileNavLink = 'flex min-h-11 items-center px-3 text-paper aria-[current=page]:text-acid'

const chapters = [
  { id: 'prototype', label: '交互原型' },
  { id: 'reports', label: '阶段报告' },
  { id: 'video', label: '原型视频' },
  { id: 'posters', label: '海报' },
] as const

const coreFeatures = [
  {
    title: '音乐卡片',
    headline: '不止听见旋律，更读懂音乐。',
    description: '从创作故事、歌词内涵到歌手经历，带你探索每一首歌背后的故事。',
    artwork: 'cards',
    treatment: 'bg-[#131923] border-[#344869]',
  },
  {
    title: 'AI 助手',
    headline: '听你的心事，为你寻找合拍的旋律。',
    description: '倾诉心情、分享经历或表达曲风偏好，让 AI 助手为你推荐契合当下的音乐。',
    artwork: 'chat',
    treatment: 'bg-[#121623] border-[#353d62]',
  },
  {
    title: '音乐随笔',
    headline: '收藏触动你的歌词，留住此刻的心情。',
    description: '将喜欢的歌词制作成专属海报，写下当下的万千感慨，让音乐成为值得回味的记忆。',
    artwork: 'notes',
    treatment: 'bg-[#1a191c] border-[#484243]',
  },
  {
    title: '一起听',
    headline: '沉浸听喜欢的音乐，遇见懂你的人。',
    description: '创建、加入或匹配听歌房间，与志趣相投的人实时交流，共享沉浸式听歌时光。',
    artwork: 'tape',
    treatment: 'bg-[#171c1a] border-[#394942]',
  },
] as const

function FeatureSketch({ artwork }: { artwork: typeof coreFeatures[number]['artwork'] }) {
  return <svg aria-hidden="true" viewBox="0 0 220 112" className="h-full w-auto max-w-[76%] overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.3">
    <g filter="url(#rough-ink)">
      {artwork === 'cards' && <>
        <path d="m50 23 96-13 11 72-98 15Z" fill="#17285b" stroke="#6685ff" />
        <path d="m72 23 103 8-6 72-105-8Z" fill="#20388c" stroke="#f2f0e9" />
        <circle cx="102" cy="60" r="18" fill="#10182e" stroke="#a6b9ff" />
        <circle cx="102" cy="60" r="11" stroke="#6685ff" />
        <circle cx="102" cy="60" r="4" fill="#d9f05b" />
        <path d="m133 49 29 2m-30 7 22 2m-23 7 27 2m-79 13 78 6" stroke="#f2f0e9" />
        <path d="m36 60-11 5m12 6-7 8m153-60 10-9m-3 18 12-3" stroke="#6685ff" />
      </>}
      {artwork === 'chat' && <>
        <path d="M41 28q1-7 9-8l85-2q11 0 12 9l-1 29q-1 8-11 8l-61-1-18 13 3-14-10-1q-10-1-10-9Z" fill="#223b98" stroke="#a6b9ff" />
        <path d="M95 61q0-6 8-7l75-1q8 0 9 7l2 24q0 8-8 8l-8 1 4 11-21-12-52 1q-8 0-8-8Z" fill="#191e35" stroke="#f2f0e9" />
        <path d="M55 43h12l5-8 7 17 7-19 6 10h36m-17 31 7-1m10 1h8m11 0h9" stroke="#a6b9ff" />
        <path d="M176 16q1 13 13 15-12 2-13 14-2-12-14-14 12-2 14-15Z" fill="#d9f05b" />
        <path d="m31 91 7-4m0 12 5-6m156-55 8-3" stroke="#6685ff" />
      </>}
      {artwork === 'notes' && <>
        <path d="m56 25 69-9 11 75-68 12Z" fill="#20388c" stroke="#6685ff" />
        <path d="m79 17 77 6-7 74-76-6Z" fill="#f2f0e9" stroke="#a6b9ff" />
        <path d="M95 42q-2 8-8 8 0-7 7-13m14 6q-2 8-8 8 0-7 7-13m-17 23 46 4m-47 6 36 3m-37 6 42 3" stroke="#294cdf" />
        <path d="m139 77 42-44 10 9-44 43-13 5Zm35-38 10 9" fill="#6685ff" stroke="#111317" />
        <path d="M43 40v15m-7-8 14 1m144 25 9-5m-7 14 10 1" stroke="#d9f05b" />
      </>}
      {artwork === 'tape' && <>
        <path d="M36 38Q39 31 47 31l124 2q10 1 10 8l1 51q-1 8-11 8L45 98q-11-1-11-9Z" fill="#20388c" stroke="#a6b9ff" />
        <path d="m47 43 122 2-1 36-121-1Z" fill="#f2f0e9" stroke="#111317" />
        <path d="M79 52h59q9 0 9 10t-9 10H79q-9 0-9-10t9-10Z" fill="#111317" />
        <circle cx="83" cy="62" r="6" stroke="#a6b9ff" />
        <circle cx="134" cy="62" r="6" stroke="#a6b9ff" />
        <path d="m71 96 8-11 60 1 9 13M48 89h3m115 2h3" stroke="#f2f0e9" />
        <path d="M64 21q9-11 19-2m50 2q11-12 23-3m40 34 9-8m-8 19 12-2" stroke="#d9f05b" />
      </>}
    </g>
  </svg>
}

function CoreFeatures() {
  return <section className={`${frame} py-12 sm:py-16 lg:py-20`} aria-labelledby="core-features-title">
    <h2 id="core-features-title" className="relative mb-8 w-fit pb-3 text-[clamp(1.85rem,4.5vw,3.5rem)] leading-tight font-black tracking-[-.045em] sm:mb-10">
      四大核心功能
      <svg aria-hidden="true" viewBox="0 0 290 16" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-2.5 w-full overflow-visible text-brand" fill="none" stroke="currentColor" strokeLinecap="round" filter="url(#rough-ink)">
        <path d="M3 11Q107 1 286 7M20 14q91-8 234-4" strokeWidth="3.5" />
      </svg>
    </h2>
    <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
      {coreFeatures.map((feature, index) => (
        <li key={feature.artwork} className={`min-w-0 rounded-piece border p-5 sm:p-7 ${feature.treatment}`}>
          <div className="flex h-24 items-start justify-between gap-3 sm:h-28">
            <span className="mt-2 inline-block -rotate-3 bg-brand-solid px-2.5 py-1 font-mono text-xl leading-none font-black text-white">
              {String(index + 1).padStart(2, '0')}
            </span>
            <FeatureSketch artwork={feature.artwork} />
          </div>
          <h3 className="mt-3 text-[clamp(1.45rem,2.65vw,2rem)] leading-tight font-black tracking-[-.035em]">{feature.title}</h3>
          <p className="mt-3 text-base leading-relaxed font-bold text-paper sm:text-lg">{feature.headline}</p>
          <p className="mt-2 max-w-[36em] text-sm leading-relaxed text-muted sm:text-base">{feature.description}</p>
        </li>
      ))}
    </ol>
  </section>
}

function Icon({ name, size = 22 }: {name: string; size?: number}) {
  const paths: Record<string, ReactNode> = {
    diagonal: <><path d="M6 18 18 6M7 6h11v11" /></>,
    down: <><path d="M12 4v15m-6-6 6 6 6-6" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  }

  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function NavText({ label }: {label: string}) {
  return <span className={navLabel}>{label}</span>
}

function Brand() {
  const [imageFailed, setImageFailed] = useState(false)
  return <a href="#" className="inline-flex min-h-11 shrink-0 items-center gap-3 text-lg font-black tracking-[-.025em]" aria-label="Music Buddy，返回首页">
    <span aria-hidden="true" className="grid size-11 shrink-0 -rotate-4 place-items-center overflow-hidden rounded-[6px] bg-paper text-lg text-ink ring-1 ring-paper/25">
      {imageFailed ? '♪' : <img src={catLogo} alt="" width="44" height="44" className="size-full object-cover" onError={() => setImageFailed(true)} />}
    </span>
    <span lang="en">Music Buddy</span>
  </a>
}

function RecordArtwork() {
  return <figure className="relative mx-auto w-full max-w-[658px] lg:translate-x-2" aria-label="套色印刷风格的黑胶唱片海报，配以手绘星星、唱针和音乐符号">
    <svg aria-hidden="true" className="block h-auto w-full overflow-visible" viewBox="0 0 660 555" fill="none">
      <defs>
        <filter id="rough-ink" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".105" numOctaves="3" seed="14" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="print-grain">
          <feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" seed="23" />
          <feColorMatrix type="matrix" values="0 0 0 0 .92  0 0 0 0 .9  0 0 0 0 .84  0 0 0 2.9 -.95" />
        </filter>
        <filter id="dark-grain">
          <feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="4" seed="18" />
          <feColorMatrix type="matrix" values="0 0 0 0 .035  0 0 0 0 .05  0 0 0 0 .13  0 0 0 3.3 -1.1" />
        </filter>
        <pattern id="halftone" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".75" fill="#08090B" opacity=".68" />
        </pattern>
        <path id="paper-shape" d="m122 77 90-9 6 3 54-9 83-5 7-4 103-7 7 3 67-8 10 9 1 45 6 29-2 21 8 56 2 52 6 20 2 52 4 33-6 9-52 8-8-2-43 9-60 4-28 7-73 3-21 6-55 3-7 4-62 4-8-9-3-51-5-11 1-43-7-32-5-64-2-28-5-26 1-33-5-26Z" />
        <path id="ink-sheet" d="m89 126 56-13 17 2 82-19 38-4 40-11 91-14 13-6 99-15 10 12 6 45 7 15 7 44 13 45 4 37 6 9 6 41 10 36 4 32 8 26-8 8-68 10-19 7-58 6-15 7-78 11-45 14-71 7-23 8-51 9-8-8-5-27-7-18-8-44-6-7-5-40-12-43-2-23-14-50-1-19-8-20-5-40Z" />
        <clipPath id="clip-paper"><use href="#paper-shape" /></clipPath>
        <clipPath id="clip-sheet"><use href="#ink-sheet" /></clipPath>
        <clipPath id="clip-record"><circle cx="332" cy="264" r="173" /></clipPath>
      </defs>

      <g stroke="#A0A4AC" strokeWidth="1" opacity=".6">
        <path d="M61 77h18m-9-9v18m513 380h18m-9-9v18M100 487h12m-6-6v12M590 73h11m-5-6v12" />
        <path d="M70 214v47m-3-6 3 6 3-6m517-67v33" strokeDasharray="2 4" />
      </g>
      <use href="#paper-shape" transform="translate(-20 32) rotate(-4 330 260)" fill="#99978e" opacity=".55" filter="url(#rough-ink)" />
      <use href="#paper-shape" transform="rotate(10 330 260)" fill="#e7e3d4" filter="url(#rough-ink)" />
      <g transform="rotate(10 330 260)" clipPath="url(#clip-paper)">
        <path d="m85 49 233-16-111 138-115 25Zm364 305 145-100 11 157-154 37Z" fill="url(#halftone)" opacity=".72" />
        <path d="M84 39h515v410H84Z" filter="url(#dark-grain)" opacity=".31" />
      </g>
      <use href="#ink-sheet" fill="#315BFF" filter="url(#rough-ink)" />
      <g clipPath="url(#clip-sheet)">
        <path d="M70 45h555v440H70Z" filter="url(#dark-grain)" opacity=".68" />
        <path d="M70 45h555v440H70Z" filter="url(#print-grain)" opacity=".4" />
        <path d="m89 174 67-67-56 147Zm441 239 70-101 8 105-83 27ZM439 53l91 5-29 34Z" fill="url(#halftone)" opacity=".8" />
        <path d="m120 164 216-52m43-11 132-24m-343 343 290-58m-251 85 189-38m29-4 97-22" stroke="#e7e3d4" strokeWidth="1" opacity=".5" filter="url(#rough-ink)" />
      </g>
      <path d="m217 60 110-20 5 8-2 6 6 7-2 6 5 8-117 23 2-8-5-5 1-9-5-7Z" fill="#d4cbb3" opacity=".85" filter="url(#rough-ink)" />
      <path d="m239 70 82-15m-76 22 61-12" stroke="#615c4f" opacity=".65" strokeWidth="1" />

      <circle cx="329" cy="269" r="174" fill="#06070a" opacity=".75" />
      <circle cx="335" cy="268" r="173" fill="#e9e5d9" filter="url(#rough-ink)" />
      <circle cx="332" cy="264" r="173" fill="#0e1014" filter="url(#rough-ink)" />
      <g clipPath="url(#clip-record)">
        {[168, 161, 154, 147, 140, 133, 126, 119, 112, 105, 98, 91, 84, 77, 70, 63].map((r, i) => (
          <circle key={r} cx={332 + (i % 3 - 1) * 1.2} cy="264" r={r} stroke={i % 3 === 0 ? '#d7d4ca' : '#969593'} strokeWidth={i % 3 === 0 ? '1.6' : '1.05'} opacity={i % 3 === 0 ? '.57' : '.4'} />
        ))}
        <path d="M161 281a173 173 0 0 1 137-185l21 108-42 57Zm236 13 104-52c19 91-55 167-118 188l-25-114Z" fill="#e5e2d8" opacity=".095" />
        <path d="M175 231a161 161 0 0 1 89-113m-76 121a148 148 0 0 1 69-100m232 155a161 161 0 0 1-116 125m106-116a149 149 0 0 1-97 101M208 351a150 150 0 0 0 81 58" stroke="#e7e3d4" strokeWidth="2" strokeLinecap="round" opacity=".53" filter="url(#rough-ink)" />
        <path d="M156 85h354v355H156Z" filter="url(#print-grain)" opacity=".45" />
        <circle cx="334" cy="265" r="60" fill="#e7e3d4" />
        <circle cx="331" cy="262" r="58" fill="#315BFF" filter="url(#rough-ink)" />
        <circle cx="331" cy="262" r="49" stroke="#151c40" opacity=".78" strokeWidth="1.3" />
        <path d="m288 272 86-18m-81 29 74-15" stroke="#141c45" strokeWidth="1.2" opacity=".8" />
        <circle cx="332" cy="264" r="6" fill="#08090B" stroke="#101635" strokeWidth="2" />
      </g>

      <g strokeLinejoin="round" strokeLinecap="round" filter="url(#rough-ink)">
        <ellipse cx="534" cy="166" rx="28" ry="16" fill="#0e1014" stroke="#F2F0E9" strokeWidth="2.6" />
        <path d="m510 162 2-18c7-15 39-14 45-1l2 17c-4 12-41 15-49 2Z" fill="#0e1014" stroke="#F2F0E9" strokeWidth="3" />
        <ellipse cx="534" cy="145" rx="23" ry="11" fill="#F2F0E9" />
        <path d="m534 156-8 57-12 28-53 61" stroke="#08090B" strokeWidth="16" />
        <path d="m533 155-8 56-13 27-53 60" stroke="#F2F0E9" strokeWidth="8" />
        <path d="m462 287 12 11-24 31-17-11Z" fill="#315BFF" stroke="#F2F0E9" strokeWidth="3" />
        <path d="m435 320 14 9-4 8" stroke="#F2F0E9" strokeWidth="2" />
      </g>

      <g stroke="#D9F05B" strokeLinecap="round" strokeLinejoin="round" filter="url(#rough-ink)">
        <path d="m154 117-19-32-3 37-39 6 36 13-5 36 26-29 35 13-21-30 23-30Z" fill="#08090B" strokeWidth="3.6" />
        <path d="m145 110 2 21m-12 0 25-9m-23 22 17-16" strokeWidth="1.8" />
        <path d="M506 437c42 11 81 8 108-14m-18 1 19-2-8 17M70 363l24 10m-27 4 20 4m-15 11 18-2" strokeWidth="3" />
      </g>
      <g stroke="#F2F0E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#rough-ink)">
        <path d="m577 100 4-37c4 8 12 13 21 16m-24 14c-8-1-16 4-16 9 1 5 12 5 15-2" />
        <path d="M111 302c-17-5-37-12-44-22-7-11 9-14 13-1 7 21-51 25-48 42 2 9 15 8 24 7" />
        <path d="m555 331 4-20m-15 23 3-18m-3 8 16-7m-17 14 15-7" strokeWidth="2.5" />
        <path d="M152 466c-8 17-17 26-35 36m19-15c-8 1-14-4-18-10 10 0 15 3 18 10Zm4-3c3-8 12-11 19-9-5 7-12 10-19 9Zm-12 12c-10 1-15-3-20-9 10-1 16 3 20 9Z" strokeWidth="2" />
      </g>
    </svg>
  </figure>
}

function currentPage() {
  const hash = window.location.hash
  if (hash === '#team') return 'team'
  if (hash === '#reports') return 'reports'
  if (hash === '#prototype') return 'prototype'
  if (hash === '#video') return 'video'
  if (hash === '#posters') return 'posters'
  return 'home'
}

export default function App() {
  const [expanded, setExpanded] = useState(false)
  const [page, setPage] = useState(currentPage)
  const [scrolled, setScrolled] = useState(false)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const main = useRef<HTMLElement>(null)
  const previousPage = useRef(page)

  useEffect(() => {
    function syncPage() {
      setPage(currentPage())
    }
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  useEffect(() => {
    function syncScroll() {
      setScrolled(window.scrollY > 8)
    }
    syncScroll()
    window.addEventListener('scroll', syncScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncScroll)
  }, [])

  useEffect(() => {
    document.title = page === 'team'
      ? '关于我们｜Music Buddy'
      : page === 'reports'
        ? '阶段报告｜Music Buddy'
        : page === 'prototype'
          ? '交互原型｜Music Buddy'
          : page === 'video'
            ? '概念视频｜Music Buddy'
            : page === 'posters'
              ? '海报｜Music Buddy'
              : 'Music Buddy'
    if (previousPage.current === page) return
    previousPage.current = page
    setExpanded(false)
    main.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page])

  function closeMobileNav(destination: ReturnType<typeof currentPage>) {
    setExpanded(false)
    if (page === destination) mobileToggle.current?.focus()
  }

  return <>
    <a href="#main" onClick={(event) => { event.preventDefault(); main.current?.focus(); main.current?.scrollIntoView() }} className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-40 focus:bg-paper focus:p-3 focus:text-ink">跳到主要内容</a>
    <header className={`sticky top-0 z-30 border-b transition-[background-color,box-shadow,border-color] duration-200 ${scrolled ? 'border-line/90 bg-ink/88 shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md' : 'border-line bg-ink'}`}>
      <div className={`${frame} flex min-h-[76px] items-center justify-between gap-6`}>
        <Brand />
        <nav aria-label="主导航" className="hidden items-center gap-1 md:flex lg:gap-4">
          <a href="#" aria-current={page === 'home' ? 'page' : undefined} className={navLink}><NavText label="首页" /></a>
          {chapters.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined} className={navLink}><NavText label={item.label} /></a>)}
          <a href="#team" aria-current={page === 'team' ? 'page' : undefined} className={navLink}><NavText label="关于我们" /></a>
        </nav>
        <button ref={mobileToggle} type="button" aria-expanded={expanded} aria-controls="mobile-navigation" aria-label={expanded ? '收起导航' : '展开导航'} onClick={() => setExpanded(!expanded)} className="grid size-11 cursor-pointer place-items-center rounded-piece border border-line md:hidden"><Icon name={expanded ? 'close' : 'menu'} /></button>
      </div>
      <nav hidden={!expanded} id="mobile-navigation" aria-label="移动端主导航" className={`${frame} max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-ink py-3 md:hidden`} onKeyDown={(event) => { if (event.key === 'Escape') { setExpanded(false); mobileToggle.current?.focus() } }}>
        <a href="#" aria-current={page === 'home' ? 'page' : undefined} onClick={() => closeMobileNav('home')} className={mobileNavLink}><NavText label="首页" /></a>
        {chapters.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined} onClick={() => closeMobileNav(item.id)} className={mobileNavLink}><NavText label={item.label} /></a>)}
        <a href="#team" aria-current={page === 'team' ? 'page' : undefined} onClick={() => closeMobileNav('team')} className={mobileNavLink}><NavText label="关于我们" /></a>
      </nav>
    </header>

    <main ref={main} id="main" tabIndex={-1}>
      {page === 'team' ? <Team frame={frame} /> : page === 'reports' ? <Reports frame={frame} /> : page === 'prototype' ? <Prototype frame={frame} /> : page === 'video' ? <Video frame={frame} /> : page === 'posters' ? <Posters frame={frame} /> : <>
      <section className={`${frame} relative grid items-center gap-6 pt-14 pb-5 sm:pt-18 lg:min-h-[590px] lg:grid-cols-[1fr_1.05fr] lg:gap-5 lg:py-9`} aria-labelledby="hero-title">
        <div className="relative z-1 min-w-0 lg:pb-5">
          <h1 id="hero-title" className="text-[clamp(1.625rem,8.5vw,4.5rem)] leading-[1.15] font-black tracking-[-.055em] lg:text-[clamp(3rem,5vw,4.5rem)]">
            <span className="block">慢下来，静下心，</span>
            <span className="block">寻找真正打动</span>
            <span className="relative inline-block pb-4">自己的音乐<svg aria-hidden="true" viewBox="0 0 390 22" preserveAspectRatio="none" className="absolute bottom-0 left-[2%] h-[.22em] w-[99%] overflow-visible" fill="none" stroke="#315BFF" strokeLinecap="round"><path d="M3 15C95 4 225 1 386 5M25 19C119 11 200 10 272 11" strokeWidth="4.7" filter="url(#rough-ink)" /><path d="M91 18c93-8 172-9 271-7" strokeWidth="1.8" /></svg></span>
          </h1>
          <a href="#concept" className={`${secondary} mt-7 sm:mt-8`}>了解产品理念 <Icon name="down" size={17} /></a>
        </div>
        <RecordArtwork />
      </section>

      <section id="concept" className="scroll-mt-[77px] border-t border-line bg-panel" aria-labelledby="concept-title">
        <div className={`${frame} grid gap-7 py-12 sm:py-16 lg:grid-cols-[.78fr_1.22fr] lg:gap-14 lg:py-20`}>
          <h2 id="concept-title" className="max-w-[16em] border-l-3 border-brand pl-5 text-[clamp(1.5rem,3vw,2.55rem)] leading-[1.45] font-black tracking-[-.025em] lg:self-start"><span lang="en">Music Buddy</span>，一款主打深入探索、情绪陪伴的音乐应用。</h2>
          <p className="max-w-[41em] text-base leading-[2] text-muted sm:text-lg">我们摒弃繁杂冗余的功能，回归听歌本质，保留搜歌、推荐、播放等基础体验。依托音乐卡片，汇聚歌曲创作背景、歌词内涵、歌手经历与采访素材，让你不必跨平台搜寻，从容读懂音乐背后的故事；搭配 AI 情绪推歌，和 AI 倾诉当下心情与日常，收获贴合心境的曲目。你还可以点击歌词生成海报，随手记下随笔与心绪；并且将「一起听」置于底部导航，让同步陪伴简单直达。</p>
        </div>
      </section>
      <CoreFeatures />
      </>}
    </main>

    <footer className="border-t border-line">
      <div className={`${frame} flex flex-wrap items-center justify-between gap-4 py-7`}>
        <Brand />
        <a href={page === 'home' ? '#' : `#${page}`} onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0 }) }} className="inline-flex min-h-11 items-center gap-2 rounded-piece text-sm text-paper hover:text-acid">返回顶部 <Icon name="diagonal" size={16} /></a>
      </div>
    </footer>
  </>
}
