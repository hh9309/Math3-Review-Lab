import React, { useState, useMemo } from 'react'
import { Card, SectionHeader, SearchBox, Tag, Tabs, M, Empty, StatStrip, subjectTone } from '../ui'
import { FORMULAS, SUBJECTS } from '../data/core'

const CATS = ['全部', '极限', '微分', '积分', '多元', '二重积分', '级数', '微分方程', '行列式', '矩阵', '方程组', '特征值', '二次型', '概率', '数字特征', '极限定理', '统计']

export default function Formulas() {
  const [q, setQ] = useState('')
  const [sub, setSub] = useState('all')
  const [cat, setCat] = useState('全部')
  const [open, setOpen] = useState(null)

  const list = useMemo(() => FORMULAS.filter(f => {
    if (sub !== 'all' && f.subject !== sub) return false
    if (cat !== '全部' && f.cat !== cat) return false
    if (q && !(f.name.includes(q) || f.cat.includes(q) || f.note.includes(q) || f.cond.includes(q))) return false
    return true
  }), [q, sub, cat])

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="03"
        title="核心公式与定理知识库"
        sub="系统整理重要公式、定理、推导过程及适用条件 —— 支持检索与学科切片筛选"
        right={<StatStrip items={[{ label: '公式总数', value: '28' }, { label: '覆盖分类', value: '17' }]} />}
      />

      {/* 筛选切片 */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <SearchBox value={q} onChange={setQ} placeholder="搜索公式名称、条件、使用提示…" className="flex-1 min-w-[240px]" />
          <Tabs
            tabs={[
              { id: 'all', label: '全部', count: FORMULAS.length },
              ...SUBJECTS.map(s => ({ id: s.id, label: s.short, count: FORMULAS.filter(f => f.subject === s.id).length })),
            ]}
            active={sub}
            onChange={setSub}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATS.map(c => (
            <Tag key={c} tone={c === cat ? 'default' : 'gray'} onClick={() => setCat(c)} active={c === cat}>{c}</Tag>
          ))}
        </div>
      </Card>

      {/* 公式卡片 */}
      {list.length === 0 ? <Empty text="没有匹配的公式，试试其他关键词" /> : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {list.map(f => (
            <Card key={f.id} className="p-5 hover:shadow-lift transition-shadow">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-paper border border-line text-xs text-muted num">{f.id}</span>
                  <h3 className="font-medium text-ink">{f.name}</h3>
                </div>
                <div className="flex gap-1.5">
                  <Tag tone={subjectTone(f.subject)}>{SUBJECTS.find(s => s.id === f.subject)?.short}</Tag>
                  <Tag tone="gray">{f.cat}</Tag>
                </div>
              </div>

              <div className="mt-3 rounded-lg bg-paper/70 border border-line/70 px-4 py-3 overflow-x-auto">
                <M tex={f.tex} block />
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg border border-line/70 p-2.5">
                  <div className="text-muted font-medium mb-1">适用条件</div>
                  <div className="text-ink leading-relaxed">{f.cond}</div>
                </div>
                <div className="rounded-lg border border-line/70 p-2.5 bg-primary-softer/50">
                  <div className="text-primary font-medium mb-1">使用提示</div>
                  <div className="text-ink leading-relaxed">{f.note}</div>
                </div>
              </div>

              <button
                onClick={() => setOpen(open === f.id ? null : f.id)}
                className="mt-3 text-xs text-primary hover:underline"
              >
                {open === f.id ? '收起考查方式 ▲' : '展开常见考查方式 ▼'}
              </button>
              {open === f.id && (
                <div className="mt-2 text-xs text-muted leading-relaxed border-t border-line/70 pt-2.5 fade-up">
                  常见考查形式：① 直接计算填空；② 与其他知识点结合的解答题第一问；③ 选择题判断条件是否满足。
                  复习建议：做到"见条件反射公式、见公式想起条件"双向联想。
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
