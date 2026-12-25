'use client'
import { useState } from 'react'
import Link from 'next/link'
import { coachingStats, coachingFields, coachingCases, coachingSessions } from '@/lib/coaching'

export default function CoachingHighlights({
  className = 'max-w-5xl mx-auto px-6 py-16 border-t border-stone-100',
  compact = false,
}: {
  className?: string
  /** 첫 화면용: 대표 사례 3건과 이력 페이지 링크만 보여준다 */
  compact?: boolean
}) {
  const [expanded, setExpanded] = useState(false)
  const cases = compact ? coachingCases.filter((c) => c.featured) : coachingCases

  return (
    <section className={className}>
      <p className="text-xs font-medium text-emerald-600 tracking-widest uppercase mb-2">2026.05 ~ 현재</p>
      <h2 className="text-2xl font-bold text-stone-900 tracking-tight">AI 코칭·강의 현장</h2>
      <p className="text-stone-500 text-sm mt-2">
        처음 시작하는 1:1 코칭부터 기업·기관 교육까지, 각자의 업무 자료로 직접 해봅니다.
      </p>

      <div className="grid grid-cols-3 gap-4 mt-8">
        {coachingStats.map((s) => (
          <div key={s.label} className="rounded-xl bg-emerald-50 px-2 py-5 text-center">
            <p className="text-lg sm:text-3xl font-bold text-emerald-700 tracking-tight whitespace-nowrap">{s.num}</p>
            <p className="text-stone-500 text-xs mt-1 break-keep">{s.label}</p>
          </div>
        ))}
      </div>

      <ul className="flex flex-wrap gap-2 mt-6">
        {coachingFields.map((f) => (
          <li key={f} className="text-xs font-medium text-stone-600 border border-stone-200 rounded-full px-3 py-1">
            {f}
          </li>
        ))}
      </ul>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
        {cases.map((c) => (
          <article key={c.title} className="rounded-xl border border-stone-200 p-5">
            <p className="text-xs font-semibold text-emerald-600">{c.who}</p>
            <h3 className="text-sm font-bold text-stone-900 mt-2 break-keep">{c.title}</h3>
            <p className="text-xs text-stone-500 leading-relaxed mt-2 break-keep">{c.desc}</p>
          </article>
        ))}
      </div>

      {compact ? (
        <Link
          href="/projects"
          className="inline-block text-sm font-semibold text-emerald-600 hover:text-emerald-800 transition-colors mt-6"
        >
          전체 보기 →
        </Link>
      ) : (
        <>
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-800 transition-colors mt-6"
          >
            {expanded ? '접기 ↑' : '일정 보기 ↓'}
          </button>

          {expanded && (
            <ul className="grid sm:grid-cols-2 gap-x-8 mt-4">
              {coachingSessions.map(([date, who, type], i) => (
                <li key={i} className="flex gap-3 text-sm py-1.5 border-b border-stone-100">
                  <span className="w-12 shrink-0 text-stone-400 tabular-nums">{date}</span>
                  <span className="flex-1 text-stone-700">{who}</span>
                  <span className="text-stone-400 text-xs self-center">{type}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
