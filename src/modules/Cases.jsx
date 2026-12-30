import React, { useState } from 'react'
import { Card, SectionHeader, StatStrip, Tag, M, StepSlices, Stars, subjectTone, subjectColor, Fold } from '../ui'
import { CASES } from '../data/core'

export default function Cases() {
  const [activeId, setActiveId] = useState(CASES[0].id)
  const [openId, setOpenId] = useState(null)
  const active = CASES.find(c => c.id === activeId)

  return (
    <div className="fade-up space-y-7">
      <SectionHeader
        no="02"
        title="六大综合实战案例库"
        sub="围绕典型考研问题，组织综合计算、分析与应用案例 —— 选择任意案例载入实验工作台"
      />

      {/* 案例卡片切片 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {CASES.map((c, idx) => {
          const loaded = activeId === c.id
          return (
            <Card key={c.id} className={`p-5 transition-all ${loaded ? 'ring-2 ring-primary/50 shadow-lift' : ''}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-md bg-primary text-white num font-semibold">{c.id}</span>
                  <span className="text-muted">{c.tag}</span>
                </div>
                {loaded && <Tag tone="default">✓ 已载入实验台</Tag>}
              </div>

              <h3 className="mt-3 text-[15px] font-semibold text-ink leading-snug">{c.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{c.desc}</p>

              {/* 统计切片 */}
              <div className="mt-4 flex divide-x divide-line rounded-lg border border-line bg-paper/50">
                {c.stats.map((s, i) => (
                  <div key={i} className="flex-1 px-3 py-2">
                    <div className="text-[10px] text-muted">{s.label}</div>
                    <div className="text-sm font-semibold text-ink num mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.features.map(f => <Tag key={f} tone={subjectTone(c.subject)}>{f}</Tag>)}
              </div>

              <button
                onClick={() => { setActiveId(c.id); setOpenId(c.id) }}
                className={`mt-4 w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                  loaded
                    ? 'bg-primary-soft text-primary border border-primary/30'
                    : 'bg-primary text-white hover:bg-primary-dark'
                }`}
              >
                {loaded ? '正在实验台中编辑 · 查看解析 ↓' : '载入案例数据 · 展开解析'}
              </button>
            </Card>
          )
        })}
      </div>

      {/* 实验台：案例解析 */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-primary text-white text-sm font-semibold num">{active.id}</span>
            <h3 className="text-lg font-semibold text-ink">{active.title}</h3>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            涉及章节：
            {active.points.map(p => <Tag key={p} tone={subjectTone(active.subject)}>{p}</Tag>)}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-xl border border-line bg-paper/50 p-5">
              <div className="text-xs text-primary font-semibold tracking-wide">PROBLEM · 题目</div>
              <div className="mt-2.5 text-sm text-ink leading-relaxed">
                <M tex={active.problem} block={active.problem.length > 50} />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-primary font-semibold tracking-wide">SOLUTION · 分步解析</span>
                <span className="text-xs text-muted">共 {active.steps.length} 步</span>
              </div>
              <StepSlices steps={active.steps} />
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-line bg-[#faf3e7] p-4">
              <div className="text-xs text-[#9a6c2c] font-semibold">INSIGHT · 命题视角</div>
              <p className="mt-2 text-sm text-muted leading-relaxed">{active.insight}</p>
            </div>

            <div className="rounded-xl border border-line p-4">
              <div className="text-xs text-muted font-semibold mb-2">知识切片</div>
              <div className="flex flex-wrap gap-1.5">
                {active.points.map(p => <Tag key={p} tone={subjectTone(active.subject)}>{p}</Tag>)}
                {active.features.map(f => <Tag key={f} tone="gray">{f}</Tag>)}
              </div>
            </div>

            <div className="rounded-xl border border-line p-4">
              <div className="text-xs text-muted font-semibold mb-2">同类案例</div>
              <div className="space-y-2">
                {CASES.filter(c => c.id !== active.id).slice(0, 3).map(c => (
                  <button
                    key={c.id}
                    onClick={() => setActiveId(c.id)}
                    className="w-full text-left px-3 py-2 rounded-lg border border-line hover:border-primary/40 hover:bg-primary-softer/50 transition-colors"
                  >
                    <div className="text-xs text-muted num">{c.id}</div>
                    <div className="text-xs text-ink mt-0.5 line-clamp-1">{c.title}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
