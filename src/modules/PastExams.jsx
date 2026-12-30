import React, { useState, useMemo } from 'react'
import { Card, SectionHeader, SearchBox, Tag, Tabs, M, Empty, StatStrip, Stars, MultiBar, subjectTone } from '../ui'
import { PAST_EXAMS } from '../data/practice'
import { SUBJECTS } from '../data/core'

const YEARS = [...new Set(PAST_EXAMS.map(e => e.year))].sort((a, b) => b - a)
const TYPES = ['全部', '选择题', '填空题', '解答题']

export default function PastExams() {
  const [q, setQ] = useState('')
  const [year, setYear] = useState('all')
  const [sub, setSub] = useState('all')
  const [type, setType] = useState('全部')
  const [open, setOpen] = useState(null)

  const list = useMemo(() => PAST_EXAMS.filter(e => {
    if (year !== 'all' && e.year !== year) return false
    if (sub !== 'all' && e.subject !== sub) return false
    if (type !== '全部' && e.type !== type) return false
    if (q && !(e.summary.includes(q) || e.point.includes(q) || e.chapter.includes(q) || e.id.toLowerCase().includes(q.toLowerCase()))) return false
    return true
  }), [q, year, sub, type])

  const byYear = YEARS.map(y => ({
    name: `${y}`,
    '微积分': PAST_EXAMS.filter(e => e.year === y && e.subject === 'calculus').length,
    '线代': PAST_EXAMS.filter(e => e.year === y && e.subject === 'linalg').length,
    '概率': PAST_EXAMS.filter(e => e.year === y && e.subject === 'prob').length,
  })).reverse()

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="04"
        title="历年考研真题数据库"
        sub="分类管理历年真题，支持按年份、章节和知识点检索（题干为考点同型改编的教学样本）"
        right={<StatStrip items={[{ label: '归档题目', value: String(PAST_EXAMS.length) }, { label: '覆盖年份', value: `${YEARS.length} 年` }]} />}
      />

      {/* 年份 × 学科分布 */}
      <Card className="p-5">
        <SectionHeader no="DIST" title="各年份题源分布" sub="按学科统计的归档题量" />
        <MultiBar
          data={byYear}
          bars={[
            { key: '微积分', name: '微积分', color: '#c1705f' },
            { key: '线代', name: '线代', color: '#5b7fa6' },
            { key: '概率', name: '概率', color: '#6a9b7e' },
          ]}
          height={220}
        />
      </Card>

      {/* 筛选切片 */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <SearchBox value={q} onChange={setQ} placeholder="搜索知识点、章节、题目摘要…" className="flex-1 min-w-[220px]" />
          <Tabs
            tabs={[{ id: 'all', label: '全部学科' }, ...SUBJECTS.map(s => ({ id: s.id, label: s.short }))]}
            active={sub}
            onChange={setSub}
          />
          <Tabs tabs={TYPES.map(t => ({ id: t, label: t }))} active={type} onChange={setType} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Tag tone={year === 'all' ? 'default' : 'gray'} onClick={() => setYear('all')} active={year === 'all'}>全部年份</Tag>
          {YEARS.map(y => (
            <Tag key={y} tone={year === y ? 'default' : 'gray'} onClick={() => setYear(y)} active={year === y}>{y}</Tag>
          ))}
        </div>
      </Card>

      {/* 题目切片列表 */}
      {list.length === 0 ? <Empty text="没有匹配的题目" /> : (
        <div className="space-y-3">
          {list.map(e => (
            <Card key={e.id} className="p-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2 py-0.5 rounded-md bg-primary text-white text-xs num font-semibold">{e.id}</span>
                <span className="text-xs text-muted num">{e.year} · {e.type}</span>
                <Tag tone={subjectTone(e.subject)}>{SUBJECTS.find(s => s.id === e.subject)?.short}</Tag>
                <Tag tone="gray">{e.point}</Tag>
                <div className="flex items-center gap-1.5 ml-auto text-xs text-muted">
                  难度 <Stars n={e.diff} /> <span className="num">{e.score} 分</span>
                </div>
              </div>

              <div className="mt-2.5 text-sm text-ink">{e.summary}</div>
              <div className="mt-1 text-xs text-muted">所属章节：{e.chapter}</div>

              <button
                onClick={() => setOpen(open === e.id ? null : e.id)}
                className="mt-2.5 text-xs text-primary hover:underline"
              >
                {open === e.id ? '收起答案与解析 ▲' : '查看答案与解析 ▼'}
              </button>

              {open === e.id && (
                <div className="mt-2.5 grid grid-cols-1 md:grid-cols-2 gap-3 fade-up">
                  <div className="rounded-lg bg-[#ecf4ef] border border-[#d5e7dc] p-3">
                    <div className="text-xs text-[#4d7a63] font-medium mb-1.5">参考答案</div>
                    <M tex={e.answer} />
                  </div>
                  <div className="rounded-lg bg-paper/70 border border-line p-3">
                    <div className="text-xs text-muted font-medium mb-1.5">解析</div>
                    <div className="text-sm text-ink leading-relaxed"><M tex={e.analysis} /></div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
