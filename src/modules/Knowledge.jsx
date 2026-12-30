import React, { useState } from 'react'
import { Card, SectionHeader, Tabs, Progress, Tag, WeightBar, StatStrip, subjectTone, subjectColor } from '../ui'
import { SUBJECTS } from '../data/core'

const CROSS_LINKS = [
  { from: '极限', to: '级数', label: '泰勒展开' },
  { from: '导数', to: '极值', label: '一阶条件' },
  { from: '特征值', to: '二次型', label: '正交变换' },
  { from: '方差', to: '二次型', label: '协方差阵' },
  { from: '积分', to: '期望', label: '密度积分' },
  { from: '中值定理', to: '不等式', label: '估计放缩' },
]

export default function Knowledge() {
  const [sub, setSub] = useState('calculus')
  const subject = SUBJECTS.find(s => s.id === sub)

  return (
    <div className="fade-up space-y-7">
      <SectionHeader
        no="01"
        title="数学三综合知识体系"
        sub="整合三大学科知识结构，建立章节关联与知识导航 —— 点击学科切片查看章节细节"
        right={
          <StatStrip
            items={[
              { label: '学科数', value: '3' },
              { label: '章节数', value: '20' },
              { label: '核心考点', value: '60+' },
            ]}
          />
        }
      />

      {/* 学科切片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SUBJECTS.map(s => (
          <button
            key={s.id}
            onClick={() => setSub(s.id)}
            className={`text-left rounded-xl border p-5 transition-all ${
              sub === s.id ? 'border-primary/60 bg-card shadow-lift' : 'border-line bg-card/70 hover:shadow-soft'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                <span className="font-semibold text-ink">{s.name}</span>
              </div>
              <span className="text-2xl font-semibold num" style={{ color: s.color }}>{s.weight}%</span>
            </div>
            <p className="mt-2 text-xs text-muted leading-relaxed">{s.desc}</p>
            <div className="mt-3">
              <Progress value={s.weight} color={s.color} height={6} />
            </div>
            <div className="mt-3 text-xs text-muted num">{s.chapters.length} 章 · 建议学时 {Math.round(s.weight * 1.2)} h</div>
          </button>
        ))}
      </div>

      {/* 章节导航 */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full" style={{ background: subject.color }} />
            <h3 className="text-lg font-semibold text-ink">{subject.name} · 章节导航</h3>
            <Tag tone={subjectTone(sub)}>考试占比 {subject.weight}%</Tag>
          </div>
          <Tabs
            tabs={SUBJECTS.map(s => ({ id: s.id, label: s.short, count: s.chapters.length }))}
            active={sub}
            onChange={setSub}
          />
        </div>

        <div className="space-y-3">
          {subject.chapters.map((ch, i) => (
            <div key={ch.id} className="rounded-xl border border-line p-4 hover:border-primary/40 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white text-xs font-semibold num"
                    style={{ background: subject.color }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="font-medium text-ink">{ch.name}</div>
                    <div className="text-xs text-muted mt-0.5">真题出现强度 {ch.examRate}%</div>
                  </div>
                </div>
                <div className="w-44">
                  <Progress value={ch.examRate * 4.6} color={subject.color} height={6} />
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ch.topics.map(t => <Tag key={t} tone={subjectTone(sub)}>{t}</Tag>)}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 章节关联 + 分值结构 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-6">
          <SectionHeader no="LINK" title="跨章节关联图" sub="三大学科之间的概念桥接 —— 综合题的命题温床" />
          <div className="flex flex-wrap gap-2.5">
            {CROSS_LINKS.map((l, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg border border-line bg-paper/60 px-3 py-2 text-sm">
                <span className="text-ink">{l.from}</span>
                <span className="text-primary text-xs px-1.5 py-0.5 rounded bg-primary-softer">{l.label}</span>
                <span className="text-ink">{l.to}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-primary-softer/70 border border-primary-soft p-4 text-sm text-muted leading-relaxed">
            💡 关联思维训练：看到"协方差矩阵"要能联想到"二次型半正定"；看到"泰勒展开"要能联想到"级数求和"。
            跨章节综合题（模块 07）正是围绕这些桥接点命制。
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeader no="CHART" title="各章节考频分布" sub="基于历年真题归档的出现强度统计" />
          <WeightBar
            data={SUBJECTS.flatMap(s => s.chapters.map(c => ({ name: c.name.length > 6 ? c.name.slice(0, 6) + '…' : c.name, value: c.examRate })))}
            height={280}
            color="#5b7fa6"
          />
        </Card>
      </div>
    </div>
  )
}
