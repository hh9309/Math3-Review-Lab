import React, { useState } from 'react'
import { Card, SectionHeader, Tag, Progress, Heatmap, StatStrip, subjectTone, M, Tabs, WeightBar } from '../ui'
import { HOTSPOTS } from '../data/practice'
import { SUBJECTS } from '../data/core'

const YEARS = ['2021', '2022', '2023', '2024', '2025']
const INTENSITY = [
  [5, 5, 4, 5, 5], [4, 5, 4, 4, 5], [4, 3, 5, 4, 4], [5, 4, 4, 5, 4],
  [3, 4, 4, 3, 5], [4, 4, 3, 5, 4], [4, 3, 5, 4, 4], [3, 4, 4, 4, 3],
  [3, 3, 4, 5, 4], [4, 3, 3, 4, 4], [3, 4, 3, 3, 5], [3, 3, 4, 3, 3],
]

export default function Hotspots() {
  const [sub, setSub] = useState('all')
  const list = HOTSPOTS.filter(h => sub === 'all' || h.subject === sub)

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        no="05"
        title="高频考点与专题突破"
        sub="梳理重点、难点及常见考查形式，开展专项强化训练"
        right={
          <StatStrip items={[
            { label: '高频考点', value: '12' },
            { label: '平均得分率', value: '62%' },
            { label: '上升考点', value: '6' },
          ]} />
        }
      />

      <Tabs
        tabs={[{ id: 'all', label: '全部考点', count: HOTSPOTS.length }, ...SUBJECTS.map(s => ({ id: s.id, label: s.short, count: HOTSPOTS.filter(h => h.subject === s.id).length }))]}
        active={sub}
        onChange={setSub}
      />

      {/* 考频排行 */}
      <Card className="p-5">
        <SectionHeader no="RANK" title="考频排行榜" sub="出现频率 = 归档真题中该考点出现次数占比" />
        <WeightBar data={HOTSPOTS.map(h => ({ name: h.name.slice(0, 7) + (h.name.length > 7 ? '…' : ''), value: h.freq }))} height={250} color="#c1705f" />
      </Card>

      {/* 考点 × 年份热力图 */}
      <Card className="p-5">
        <SectionHeader no="MAP" title="考点 × 年份 考查强度热力图" sub="颜色越深表示当年考查力度越大（0-5 级）" />
        <Heatmap
          rows={HOTSPOTS.map(h => h.name)}
          cols={YEARS}
          value={(r, c) => INTENSITY[r][c]}
          colLabel="年份"
          rowLabel="考点"
        />
      </Card>

      {/* 考点切片 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {list.map((h, i) => (
          <Card key={h.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg text-white text-xs font-semibold flex items-center justify-center num"
                  style={{ background: SUBJECTS.find(s => s.id === h.subject)?.color }}>
                  {String(HOTSPOTS.indexOf(h) + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="font-medium text-ink">{h.name}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                    <Tag tone={subjectTone(h.subject)}>{SUBJECTS.find(s => s.id === h.subject)?.short}</Tag>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                      h.trend === 'up' ? 'bg-[#faeeee] text-[#b0524f]' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {h.trend === 'up' ? '▲ 命题上升' : '— 保持稳定'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-semibold num" style={{ color: SUBJECTS.find(s => s.id === h.subject)?.color }}>{h.freq}%</div>
                <div className="text-[10px] text-muted">考频</div>
              </div>
            </div>

            <div className="mt-3">
              <Progress value={h.freq * 5} color={SUBJECTS.find(s => s.id === h.subject)?.color} height={6} label={`平均得分 ${h.avgScore}/12`} />
            </div>

            <div className="mt-3">
              <div className="text-xs text-muted font-medium mb-1.5">常见考查形式</div>
              <div className="flex flex-wrap gap-1.5">
                {h.forms.map(f => <Tag key={f} tone="gray">{f}</Tag>)}
              </div>
            </div>

            <div className="mt-3 rounded-lg bg-primary-softer/60 border border-primary-soft px-3 py-2.5">
              <div className="text-xs text-primary font-medium">突破提示</div>
              <div className="mt-1 text-xs text-muted leading-relaxed">{h.tip}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
