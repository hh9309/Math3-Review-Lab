import React, { useState } from 'react'
import { Card, SectionHeader, Tag, Stars, M, StepSlices, StatStrip, subjectTone, Empty } from '../ui'
import { CROSS } from '../data/practice'

export default function CrossChapter() {
  const [activeId, setActiveId] = useState(CROSS[0].id)
  const [hintLevel, setHintLevel] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const active = CROSS.find(c => c.id === activeId)

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="07"
        title="跨章节综合题训练"
        sub="设计多知识点融合的综合题，提升数学分析与综合应用能力 —— 提示逐级解锁，独立完成后再看解析"
        right={<StatStrip items={[{ label: '综合题', value: String(CROSS.length) }, { label: '平均跨度', value: '3 章' }, { label: '难度', value: '4.2/5' }]} />}
      />

      {/* 题目切片选择 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {CROSS.map(c => (
          <button
            key={c.id}
            onClick={() => { setActiveId(c.id); setHintLevel(0); setShowSolution(false) }}
            className={`text-left rounded-xl border p-3.5 transition-all ${
              activeId === c.id ? 'border-primary/60 bg-card shadow-lift' : 'border-line bg-card/60 hover:shadow-soft'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-primary num font-semibold">{c.id}</span>
              <Stars n={c.diff} />
            </div>
            <div className="mt-2 text-xs text-ink font-medium leading-snug line-clamp-2">{c.title}</div>
            <div className="mt-2 flex flex-wrap gap-1">
              {c.chain.slice(0, 2).map(t => <Tag key={t} tone="gray">{t}</Tag>)}
            </div>
          </button>
        ))}
      </div>

      {/* 实验台 */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-primary text-white text-sm font-semibold num">{active.id}</span>
              <h3 className="text-lg font-semibold text-ink">{active.title}</h3>
            </div>
            {/* 知识点串联链 */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted">知识链：</span>
              {active.chain.map((t, i) => (
                <React.Fragment key={t}>
                  <Tag tone="default">{t}</Tag>
                  {i < active.chain.length - 1 && <span className="text-primary/60">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="text-sm text-muted">难度 <Stars n={active.diff} /></div>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-xl border border-line bg-paper/50 p-5">
              <div className="text-xs text-primary font-semibold tracking-wide">PROBLEM · 综合题</div>
              <div className="mt-2.5 text-sm text-ink leading-relaxed">
                <M tex={active.prompt} block />
              </div>
            </div>

            {/* 渐进提示 */}
            <div className="rounded-xl border border-line p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs text-[#9a6c2c] font-semibold">HINTS · 渐进提示（共 {active.hints.length} 级）</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setHintLevel(h => Math.min(active.hints.length, h + 1))}
                    disabled={hintLevel >= active.hints.length}
                    className="px-3 py-1 rounded-lg text-xs bg-[#faf3e7] text-[#9a6c2c] border border-[#efdfc3] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    解锁下一级提示
                  </button>
                  <button
                    onClick={() => { setHintLevel(active.hints.length); setShowSolution(true) }}
                    className="px-3 py-1 rounded-lg text-xs bg-primary text-white"
                  >
                    直接看解析
                  </button>
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {active.hints.map((h, i) => (
                  <div
                    key={i}
                    className={`rounded-lg border px-3.5 py-2.5 text-sm transition-all ${
                      i < hintLevel
                        ? 'border-[#efdfc3] bg-[#faf3e7]/60 text-ink fade-up'
                        : 'border-line bg-gray-50 text-gray-300 select-none'
                    }`}
                  >
                    <span className="text-xs text-[#9a6c2c] font-medium num mr-2">提示 {i + 1}</span>
                    {i < hintLevel ? <M tex={h} /> : '•••••• 未解锁'}
                  </div>
                ))}
              </div>
            </div>

            {/* 解析 */}
            {showSolution && (
              <div className="rounded-xl border border-line p-5 fade-up">
                <div className="text-xs text-primary font-semibold mb-4">SOLUTION · 完整解析</div>
                <StepSlices steps={active.solution.map((s, i) => ({ title: `步骤 ${i + 1}`, body: s }))} />
                <div className="mt-4 rounded-lg bg-[#ecf4ef] border border-[#d5e7dc] px-4 py-3">
                  <div className="text-xs text-[#4d7a63] font-medium">最终答案</div>
                  <div className="mt-1.5"><M tex={active.answer} /></div>
                </div>
              </div>
            )}
          </div>

          {/* 侧栏 */}
          <div className="space-y-4">
            <div className="rounded-xl border border-line p-4">
              <div className="text-xs text-muted font-semibold mb-2.5">训练建议</div>
              <ol className="text-xs text-muted space-y-2 leading-relaxed list-decimal list-inside">
                <li>先独立思考 10 分钟，写下你能确定的第一步</li>
                <li>卡住时逐级解锁提示，但不要一次看完</li>
                <li>看完解析后合上，独立重写一遍完整过程</li>
                <li>一周后重做，检验是否真正掌握</li>
              </ol>
            </div>

            <div className="rounded-xl border border-line p-4">
              <div className="text-xs text-muted font-semibold mb-2.5">考核维度</div>
              {[
                ['知识跨度', 85],
                ['计算强度', 60],
                ['概念深度', 75],
                ['建模能力', 55],
              ].map(([k, v]) => (
                <div key={k} className="mb-2.5">
                  <div className="flex justify-between text-xs text-muted mb-1">
                    <span>{k}</span><span className="num">{v}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${v}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-primary-softer/60 border border-primary-soft p-4">
              <div className="text-xs text-primary font-medium">为什么练综合题？</div>
              <p className="mt-1.5 text-xs text-muted leading-relaxed">
                解答题约 70% 的分值来自多知识点复合结构。跨章节训练把"知识点孤岛"连成网络，
                是从 90 分到 120 分的关键跳板。
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
