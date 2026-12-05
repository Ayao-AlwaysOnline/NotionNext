'use client'

import { useRouter } from 'next/router'

/**
 * Studio Works · 开放产品
 * 语言严格跟随父级 Studios 页面路径：
 *   /studios      → 中文 → /luojing
 *   /studios-en   → English → /luojing-en
 *   /studios-ja   → 日本語 → /luojing-ja
 *  其他/未知      → 中文 → /luojing
 * 不做自动检测、不提供语言切换、不写 cookie。
 */
const COPY = {
  zh: {
    eyebrow: 'Studio Works',
    title: '开放产品',
    sub: 'Seaportcy Studios 除了客户项目，也做自己的产品。',
    kicker: '开放产品 · 01',
    name: '罗经',
    desc: '把传统术数做成可复现的推演。八套体系、规则公开、置信度标注，全程离线。',
    tags: ['Android', 'HarmonyOS', 'Web'],
    cta: '了解罗经',
    soon1: '下一个作品',
    soon1sub: '筹备中',
    soon2: '更多作品',
    soon2sub: '陆续开放',
    foot: '作品会持续增加。这里只放已经开放的产品。',
    href: '/luojing'
  },
  en: {
    eyebrow: 'Studio Works',
    title: 'Open Products',
    sub: 'Alongside client work, Seaportcy Studios builds its own products.',
    kicker: 'Open product · 01',
    name: 'Luojing',
    desc: 'Traditional divination, made reproducible. Eight systems, published rules, explicit confidence, fully offline.',
    tags: ['Android', 'HarmonyOS', 'Web'],
    cta: 'Explore Luojing',
    soon1: 'Next work',
    soon1sub: 'In progress',
    soon2: 'More works',
    soon2sub: 'Coming soon',
    foot: 'More works will follow. Only released products appear here.',
    href: '/luojing-en'
  },
  ja: {
    eyebrow: 'Studio Works',
    title: '公開プロダクト',
    sub: 'Seaportcy Studios は受託案件だけでなく、自社プロダクトも手がけています。',
    kicker: '公開プロダクト · 01',
    name: '羅経',
    desc: '伝統術数を再現可能な推演へ。八つの体系、公開された規則、信頼度の明示、完全オフライン。',
    tags: ['Android', 'HarmonyOS', 'Web'],
    cta: '羅経を見る',
    soon1: '次の作品',
    soon1sub: '準備中',
    soon2: 'その他の作品',
    soon2sub: '順次公開',
    foot: '作品は順次追加されます。ここには公開済みの製品のみを掲載しています。',
    href: '/luojing-ja'
  }
}

function langOf(router) {
  const locale = String(router?.locale || '')
  if (locale.includes('ja')) return 'ja'
  if (locale.includes('en')) return 'en'
  const asPath = String(router?.asPath || '')
  if (asPath.startsWith('/studios-ja')) return 'ja'
  if (asPath.startsWith('/studios-en')) return 'en'
  return 'zh'
}

export default function Works() {
  const router = useRouter()
  const lang = langOf(router)
  const c = COPY[lang]

  return (
    <section id='works' className='lj-works relative'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6'>
        <div className='lj-works-head'>
          <span className='eb rv2'>{c.eyebrow}</span>
          <h2 className='h2 rv2'>{c.title}</h2>
          <p className='lj-works-sub rv2'>{c.sub}</p>
        </div>

        <div className='lj-works-rail' role='list'>
          <a className='lj-works-card is-live rv2' href={c.href} role='listitem' aria-label={c.name}>
            <span className='lj-works-top'>
              <span className='lj-works-mark' aria-hidden='true'>
                <svg viewBox='0 0 40 40' fill='none'>
                  <circle cx='20' cy='20' r='15.2' stroke='#ECBC56' strokeWidth='1' opacity='.42' />
                  <circle cx='20' cy='20' r='9.4' stroke='#ECBC56' strokeWidth='1' opacity='.72' />
                  <path d='M20 11 L22.8 20 L20 29 L17.2 20 Z' fill='#ECBC56' />
                  <path d='M20 20 L22.8 20 L20 29 L17.2 20 Z' fill='#C9536F' opacity='.9' />
                  <circle cx='20' cy='20' r='2.2' fill='#0C0A08' />
                  <circle cx='20' cy='20' r='1' fill='#E74483' />
                </svg>
              </span>
              <span className='lj-works-kicker'>{c.kicker}</span>
            </span>
            <h3 className='lj-works-name'>{c.name}</h3>
            <p className='lj-works-desc'>{c.desc}</p>
            <span className='lj-works-tags'>
              {c.tags.map(t => <i key={t}>{t}</i>)}
            </span>
            <span className='lj-works-foot-row'>
              <span className='lj-works-link'>{c.cta}</span>
              <span className='lj-works-arrow' aria-hidden='true'>
                <svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='M5 12h14M13 6l6 6-6 6' />
                </svg>
              </span>
            </span>
          </a>

          <div className='lj-works-card is-soon' role='listitem' aria-disabled='true'>
            <span className='lj-works-soon-top'>
              <span className='lj-works-soon-num'>02</span>
              <span className='lj-works-soon-dot' aria-hidden='true'></span>
            </span>
            <h3 className='lj-works-name'>{c.soon1}</h3>
            <p className='lj-works-desc'>{c.soon1sub}</p>
            <span className='lj-works-soon-line' aria-hidden='true'></span>
          </div>

          <div className='lj-works-card is-soon' role='listitem' aria-disabled='true'>
            <span className='lj-works-soon-top'>
              <span className='lj-works-soon-num'>03</span>
              <span className='lj-works-soon-dot' aria-hidden='true'></span>
            </span>
            <h3 className='lj-works-name'>{c.soon2}</h3>
            <p className='lj-works-desc'>{c.soon2sub}</p>
            <span className='lj-works-soon-line' aria-hidden='true'></span>
          </div>
        </div>

        <p className='lj-works-foot rv2'>{c.foot}</p>
      </div>
    </section>
  )
}
