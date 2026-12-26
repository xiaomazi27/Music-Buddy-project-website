import { useState } from 'react'
import memberOne from './assets/team-01.webp'
import memberTwo from './assets/team-02.webp'
import memberThree from './assets/team-03.webp'
import memberFour from './assets/team-04.webp'

const members = [
  {
    name: '马瑞霞', email: '235655093@qq.com', photo: memberOne, accent: 'text-brand', tilt: '-rotate-2', sketch: 'star',
    major: '24级 数字媒体技术专业',
    duties: ['产品经理&项目经理', '产品网站设计&搭建', '用户调研&评估', '高保真原型制作（辅助）', '文档撰写', '阶段汇报', '产品海报制作'],
  },
  {
    name: '邹昕彤', email: '18813028922@163.com', photo: memberTwo, accent: 'text-acid', tilt: 'rotate-1', sketch: 'note',
    major: '24级 语言学专业',
    duties: ['产品海报制作', '文档撰写', '讲演PPT制作', '用户调研&评估', '阶段汇报'],
  },
  {
    name: '刘沙奇', email: '3523117323@qq.com', photo: memberThree, accent: 'text-brand', tilt: '-rotate-1', sketch: 'spiral',
    major: '24级 大数据技术与应用专业',
    duties: ['UI设计', '高保真原型制作（主要）', '产品网站设计', '用户调研&评估', '阶段汇报'],
  },
  {
    name: '吴悠', email: '3177800892@qq.com', photo: memberFour, accent: 'text-acid', tilt: 'rotate-2', sketch: 'rays',
    major: '24级 计算机科学与技术专业',
    duties: ['程序开发', '用户调研&评估', '文档撰写', '阶段汇报'],
  },
] as const

function Badge({ member, index }: { member: typeof members[number]; index: number }) {
  const [failed, setFailed] = useState(false)
  const ink = member.accent === 'text-brand' ? 'text-brand' : 'text-ink'
  const accent = member.accent === 'text-brand' ? 'bg-brand' : 'bg-acid'
  return <li className="group relative min-w-0 p-1.5 hover:z-10 focus-within:z-10 motion-safe:animate-[badge-entry_720ms_ease-in-out]" style={{ animationDelay: `${index * 70}ms` }}>
    <div className={`${member.tilt} relative mx-auto flex h-full max-w-[19rem] origin-[50%_2rem] flex-col pt-10 motion-safe:group-hover:animate-[badge-wake_460ms_ease-in-out]`}>
      <svg aria-hidden="true" viewBox="0 0 270 64" className={`${member.accent} pointer-events-none absolute top-0 left-0 h-16 w-full overflow-visible`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g filter="url(#badge-rough)">
          <path d="M122 58C124 35 140 6 157 8c18 2 2 34-12 51" stroke="#08090B" strokeWidth="16" />
          <path d="M122 58C124 35 140 6 157 8c18 2 2 34-12 51" stroke="currentColor" strokeWidth="11" />
          <path d="M127 44c5-12 15-28 24-33" stroke="#F2F0E9" strokeWidth="1.4" opacity=".75" />
          <path d="m168 23 8-5m-5 13 11-2" stroke="currentColor" strokeWidth="1.9" />
        </g>
      </svg>
      <figure className="relative isolate flex flex-1 flex-col rounded-[1.15rem_.95rem_1.2rem_.9rem] border border-ink bg-paper px-[9%] pt-8 pb-5 text-ink shadow-[4px_6px_0_#2c2e35]">
        <svg aria-hidden="true" viewBox="0 0 260 340" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 size-full overflow-hidden rounded-[inherit]" fill="none">
          <rect width="260" height="340" filter="url(#badge-grain)" opacity=".35" />
          <path d="M15 13C81 11 170 14 243 11q7-1 7 10l-1 298q1 11-12 11l-215-1q-13 1-13-10L11 24q-1-9 4-11Z" stroke="currentColor" strokeWidth="1.15" opacity=".58" filter="url(#badge-rough)" />
          <path d="M17 36v-13h23m182 299h19v-15" stroke="currentColor" strokeWidth="1" opacity=".48" />
        </svg>
        <span aria-hidden="true" className="absolute top-3 left-1/2 h-[7px] w-9 -translate-x-1/2 rounded-full bg-ink" />
        <span aria-hidden="true" className={`${member.accent} absolute top-0 left-1/2 h-[1.15rem] w-[.85rem] -translate-x-[70%] -rotate-6 rounded-[3px] border-2 border-ink bg-current`} />

        <div className="relative aspect-[1/1.08] rounded-[42%_43%_39%_41%/34%_37%_34%_36%] border-[3px] border-ink bg-card p-[2px]">
          <div className="relative size-full overflow-hidden rounded-[inherit]">
            {failed
              ? <span role="img" aria-label={`${member.name}的照片暂不可用`} className="grid size-full place-items-center p-4 text-center text-sm text-paper">照片暂不可用</span>
              : <img src={member.photo} alt={`${member.name}的照片`} width={560} height={610} className="block size-full object-cover" onError={() => setFailed(true)} />}
          </div>
        </div>

        <figcaption className="relative mt-4 flex grow flex-col">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span aria-hidden="true" className={`${ink} block font-mono text-sm leading-none font-bold tabular-nums`}>{String(index + 1).padStart(2, '0')}</span>
              <h2 className="mt-1.5 text-[clamp(1.125rem,2vw,1.65rem)] leading-tight font-black tracking-[.07em]">{member.name}</h2>
            </div>
            <svg aria-hidden="true" viewBox="0 0 50 44" className={`${ink} h-9 w-10 shrink-0 overflow-visible`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" filter="url(#badge-rough)">
            {member.sketch === 'star' && <path d="m24 4 5 12 15-2-11 10 4 14-12-8-13 8 4-14-11-8 15 1Z" />}
            {member.sketch === 'note' && <path d="M20 33 18 11l18-4 1 22m-17 4c-2-5-13-3-12 3 1 6 13 3 12-3Zm17-4c-2-5-12-3-12 3 1 5 13 2 12-3ZM19 17l17-4" />}
            {member.sketch === 'spiral' && <path d="M42 25C44 10 28 3 16 9S3 30 16 36c11 6 25-5 21-15-4-9-17-10-21-1s10 14 13 5c2-4-5-7-7-3" />}
            {member.sketch === 'rays' && <path d="M25 5c-1 12 4 17 16 16-11 2-14 6-13 17-3-11-6-14-17-15 10-2 13-7 14-18ZM39 6l-3 7M7 9l6 5m28 20 5 3" />}
            </svg>
          </div>
          <div className="mt-2 min-h-5">
            {member.major && <p className="text-sm leading-5 font-semibold text-[#233bb4]">{member.major}</p>}
          </div>
          <svg aria-hidden="true" viewBox="0 0 180 8" preserveAspectRatio="none" className={`${ink} mt-3 h-1 w-full opacity-70`} fill="none" stroke="currentColor" strokeLinecap="round" filter="url(#badge-rough)">
            <path d="M2 4c58-3 119-1 176-2M11 6c36-1 65-2 95-1" strokeWidth="1.8" />
          </svg>
          <ul className="mt-3 space-y-1.5 text-sm leading-[1.45]">
            {member.duties.map((duty) => <li key={duty} className="flex items-start gap-2">
              <span aria-hidden="true" className={`${accent} mt-[.42em] size-2 shrink-0 -rotate-12 rounded-[2px_1px_2px_1px] border border-ink`} />
              <span>{duty}</span>
            </li>)}
          </ul>
          <div className="mt-auto pt-3">
            <a href={`mailto:${member.email}`} aria-label={`发邮件给${member.name}：${member.email}`} className="flex min-h-11 items-center gap-2 rounded-sm font-mono text-sm leading-tight text-[#233bb4] underline decoration-[#233bb4]/45 underline-offset-3 hover:decoration-current">
              <svg aria-hidden="true" viewBox="0 0 20 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 3 16-1v11l-16 1V3Zm0 1 8 5 8-6" /></svg>
              <span className="min-w-0 [overflow-wrap:anywhere]">{member.email}</span>
            </a>
          </div>
        </figcaption>
      </figure>
    </div>
  </li>
}

export default function Team({ frame }: { frame: string }) {
  return <section className={`${frame} isolate py-12 sm:py-15 lg:pt-16 lg:pb-20`} aria-labelledby="team-title">
    <svg aria-hidden="true" className="pointer-events-none absolute size-0">
      <defs>
        <filter id="badge-rough" x="-10%" y="-15%" width="120%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".13" numOctaves="2" seed="7" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="badge-grain">
          <feTurbulence type="fractalNoise" baseFrequency=".82" numOctaves="3" seed="3" />
          <feColorMatrix type="matrix" values="0 0 0 0 .09 0 0 0 0 .10 0 0 0 0 .12 0 0 0 1.6 -.65" />
        </filter>
      </defs>
    </svg>
    <div className="relative mx-auto mb-5 w-fit px-2 text-center sm:mb-9 sm:px-16">
      <h1 id="team-title" className="relative z-1">
        <span lang="en" className="block text-[clamp(2.45rem,8vw,6.25rem)] leading-none font-black tracking-[-.073em]">Music Buddy</span>
        <span className="relative mt-5 inline-block pb-4 text-[clamp(1.4rem,4.1vw,3rem)] leading-tight font-black tracking-[.08em] text-acid">
          团队成员介绍
          <svg aria-hidden="true" viewBox="0 0 320 16" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[.22em] w-full overflow-visible" fill="none" stroke="currentColor" strokeLinecap="round" filter="url(#badge-rough)">
            <path d="M3 10Q114 2 317 6M22 14q136-5 264-3" strokeWidth="2.7" />
          </svg>
        </span>
      </h1>
      <svg aria-hidden="true" viewBox="0 0 108 94" className="absolute top-1/2 -left-11 hidden w-24 -translate-y-1/2 -rotate-12 overflow-visible text-brand sm:block lg:-left-22 lg:w-29" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" filter="url(#badge-rough)">
        <path d="M18 37c-7-24 34-38 61-19 31 22 10 69-26 66C17 82 7 65 18 37Z" strokeWidth="3.5" />
        <path d="M25 45C41 17 75 17 84 43M19 54c1 16 20 28 37 26m-26-8c10 8 33 8 43-1" strokeWidth="1.7" />
        <path d="M44 41c10-9 25-3 25 7 0 11-14 15-22 10-6-4-8-11-3-17Z" fill="currentColor" />
        <circle cx="55" cy="49" r="2.6" fill="#F2F0E9" stroke="none" />
        <path d="m6 24 10 3M7 9l12 10M90 75l9 7m-15 2 2 8" strokeWidth="2" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute top-[15%] -right-6 hidden w-19 rotate-9 overflow-visible text-acid sm:block lg:-right-16 lg:w-24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" filter="url(#badge-rough)">
        <path d="m48 10 7 25 26-5-18 17 12 24-27-10-20 15 6-26-21-14 26-1Z" strokeWidth="3.4" />
        <path d="m70 13 6-9m8 14 11-3M9 68l10-5m-3 17 8-8m58 9 10 9" strokeWidth="2.2" />
      </svg>
    </div>
    <ol className="mx-auto grid max-w-[44rem] grid-cols-1 gap-x-3 gap-y-4 min-[480px]:grid-cols-2 sm:gap-x-7 lg:max-w-none lg:grid-cols-4 lg:gap-x-7">
      {members.map((member, index) => <Badge key={member.name} member={member} index={index} />)}
    </ol>
    <p className="relative mx-auto mt-10 flex w-fit max-w-full items-start gap-3 border-t border-dashed border-acid/55 px-2 pt-5 text-base leading-relaxed text-paper sm:mt-14 sm:px-5">
      <svg aria-hidden="true" viewBox="0 0 22 22" className="mt-1 size-5 shrink-0 text-acid" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" filter="url(#badge-rough)">
        <path d="m11 2 2 6 7 1-5 4 1 7-5-4-6 4 1-7-5-4 7-1Z" />
      </svg>
      <span>本项目诞生于北京语言大学 2026 下半年人机交互课程。如果你被我们项目吸引，欢迎火速联系我们✨</span>
    </p>
  </section>
}
