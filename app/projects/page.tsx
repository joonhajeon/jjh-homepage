import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'
import { Lecture, LectureCategory } from '@/types'
import CoachingHighlights from '@/components/CoachingHighlights'
import { sampleLectures } from '@/lib/lectures'

// 2026년 AI 코칭·강의는 위 요약 블록에 모으고, 아래에는 그 전부터의 경력만 둔다.
const careerGroups: { label: string; categories: LectureCategory[] }[] = [
  { label: '컨설팅', categories: ['consulting'] },
  { label: '창업 평가·멘토링·강의', categories: ['startup_mentor', 'startup_lecture'] },
  { label: '커리어 강의', categories: ['career_lecture'] },
]

export default async function ProjectsPage() {
  let lectures: Lecture[] = []

  if (isSupabaseConfigured) {
    const { data } = await getSupabase()
      .from('lectures')
      .select('*')
      .order('date', { ascending: false })
    lectures = (data as Lecture[]) ?? []
  } else {
    lectures = [...sampleLectures].sort((a, b) => b.date.localeCompare(a.date))
  }

  return (
    <div className="max-w-5xl mx-auto px-6 pt-16 pb-24">
      <p className="text-xs font-medium text-emerald-600 tracking-widest uppercase mb-4">Work</p>
      <h1 className="text-3xl font-bold text-stone-900 mb-3 tracking-tight">강의·컨설팅 이력</h1>
      <p className="text-stone-500 mb-12 text-sm break-keep">
        지금 하고 있는 AI 코칭·강의와, 그동안 쌓아온 경력을 정리했습니다.
      </p>

      <CoachingHighlights className="mb-20" />

      <p className="text-xs font-medium text-emerald-600 tracking-widest uppercase mb-2">Career</p>
      <h2 className="text-2xl font-bold text-stone-900 mb-8 tracking-tight">그동안 쌓아온 경력</h2>

      {careerGroups.map((group) => {
        const items = lectures.filter(
          (l) =>
            group.categories.includes(l.category as LectureCategory) &&
            !(l.category === 'consulting' && l.date >= '2026'),
        )
        if (!items.length) return null
        return (
          <div key={group.label} className="mb-10">
            <h3 className="text-sm font-semibold text-stone-500 pb-2 border-b border-stone-200">{group.label}</h3>
            <ul>
              {items.map((l) => (
                <li key={l.id} className="flex gap-4 py-2.5 border-b border-stone-100 text-sm">
                  <span className="w-10 shrink-0 text-stone-400 tabular-nums">{l.date.slice(0, 4)}</span>
                  <div className="flex-1 flex flex-col sm:flex-row sm:gap-4">
                    <span className="sm:w-64 sm:shrink-0 text-stone-500 break-keep">{l.organization}</span>
                    <span className="text-stone-900 break-keep">{l.title}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
