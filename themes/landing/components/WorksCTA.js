'use client'

import { useRouter } from 'next/router'

/** Hero 次级入口：作品区。语言跟随 Studios 当前页面，不做自动检测。 */
export default function WorksCTA() {
  const router = useRouter()
  const asPath = router?.asPath || ''
  const locale = String(router?.locale || '')
  const isEn = locale.includes('en') || asPath.startsWith('/studios-en')
  const label = isEn ? 'Works' : '作品'

  const jumpToWorks = e => {
    e.preventDefault()
    const el = document.getElementById('works')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <a href='#works' onClick={jumpToWorks} className='btn lj-hero-works w-full sm:w-auto sm:ml-4'>
      {label}
      <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' style={{ marginLeft: 8 }}>
        <path d='M12 5v14M6 13l6 6 6-6' />
      </svg>
    </a>
  )
}
