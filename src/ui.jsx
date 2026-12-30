import React, { useMemo } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, CartesianGrid,
} from 'recharts'

// —— 数学公式渲染 ——
export function M({ tex, block = false }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, { displayMode: block, throwOnError: false, strict: false })
    } catch {
      return tex
    }
  }, [tex, block])
  return block
    ? <div className="my-2 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />
    : <span dangerouslySetInnerHTML={{ __html: html }} />
}

// —— 分区标题（编号切片风格） ——
export function SectionHeader({ no, title, sub, right }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-5">
      <div>
        <div className="flex items-center gap-2.5">
          {no && (
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-primary text-white text-xs font-semibold num tracking-wider">
              {no}
            </span>
          )}
          <h2 className="text-xl font-semibold text-ink">{title}</h2>
        </div>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      </div>
      {right}
    </div>
  )
}

// —— 卡片 ——
export function Card({ children, className = '', hover = false }) {
  return (
    <div className={`bg-card rounded-xl border border-line shadow-soft ${hover ? 'transition-shadow hover:shadow-lift' : ''} ${className}`}>
      {children}
    </div>
  )
}

// —— 标签 ——
export function Tag({ children, tone = 'default', onClick, active }) {
  const tones = {
    default: 'bg-primary-softer text-primary border-primary-soft',
    calc: 'bg-[#f9eeeb] text-[#a95845] border-[#f0d9d2]',
    linalg: 'bg-[#eaf1f7] text-[#44617f] border-[#d4e2ee]',
    prob: 'bg-[#ecf4ef] text-[#4d7a63] border-[#d5e7dc]',
    amber: 'bg-[#faf3e7] text-[#9a6c2c] border-[#efdfc3]',
    gray: 'bg-gray-100 text-gray-600 border-gray-200',
    danger: 'bg-[#faeeee] text-[#b0524f] border-[#f0d7d6]',
  }
  const Comp = onClick ? 'button' : 'span'
  return (
    <Comp
      onClick={onClick}
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border whitespace-nowrap ${tones[tone] || tones.default} ${onClick ? 'cursor-pointer transition-all' : ''} ${active ? 'ring-2 ring-primary/40' : ''}`}
    >
      {children}
    </Comp>
  )
}

export function subjectTone(id) {
  return id === 'calculus' ? 'calc' : id === 'linalg' ? 'linalg' : 'prob'
}
export function subjectColor(id) {
  return id === 'calculus' ? '#c1705f' : id === 'linalg' ? '#5b7fa6' : '#6a9b7e'
}

// —— 统计切片 ——
export function StatStrip({ items, className = '' }) {
  return (
    <div className={`flex flex-wrap items-stretch divide-x divide-line rounded-lg border border-line bg-paper/60 ${className}`}>
      {items.map((it, i) => (
        <div key={i} className="flex-1 min-w-[110px] px-4 py-2.5">
          <div className="text-[11px] text-muted">{it.label}</div>
          <div className={`mt-0.5 text-lg font-semibold num ${it.color || 'text-ink'}`}>{it.value}</div>
        </div>
      ))}
    </div>
  )
}

// —— 进度条 ——
export function Progress({ value, max = 100, color = '#44618d', height = 8, label }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div>
      {label && (
        <div className="flex justify-between text-xs text-muted mb-1">
          <span>{label}</span>
          <span className="num">{value}%</span>
        </div>
      )}
      <div className="w-full rounded-full bg-gray-100 overflow-hidden" style={{ height }}>
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}

// —— 难度星 ——
export function Stars({ n, max = 5 }) {
  return (
    <span className="text-amber text-sm tracking-tight">
      {'★'.repeat(n)}<span className="text-gray-300">{'★'.repeat(max - n)}</span>
    </span>
  )
}

// —— Tab 切片 ——
export function Tabs({ tabs, active, onChange, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`px-3.5 py-1.5 rounded-lg text-sm border transition-all ${
            active === t.id
              ? 'bg-primary text-white border-primary shadow-soft'
              : 'bg-card text-muted border-line hover:border-primary/40 hover:text-primary'
          }`}
        >
          {t.label}
          {t.count !== undefined && (
            <span className={`ml-1.5 text-xs num ${active === t.id ? 'text-white/80' : 'text-muted/70'}`}>{t.count}</span>
          )}
        </button>
      ))}
    </div>
  )
}

// —— 折叠面板 ——
export function Fold({ title, children, defaultOpen = false, no }) {
  const [open, setOpen] = React.useState(defaultOpen)
  return (
    <div className="border border-line rounded-lg bg-card overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-2.5 px-4 py-3 text-left hover:bg-paper/70 transition-colors"
      >
        {no && <span className="text-xs text-muted num font-semibold">{no}</span>}
        <span className="flex-1 text-sm font-medium text-ink">{title}</span>
        <span className={`text-muted text-xs transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {open && <div className="px-4 pb-4 pt-1 border-t border-line/70 fade-up">{children}</div>}
    </div>
  )
}

// —— 步骤列表（解题切片） ——
export function StepSlices({ steps }) {
  return (
    <div className="space-y-2.5">
      {steps.map((s, i) => (
        <div key={i} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-primary-soft text-primary text-xs font-semibold flex items-center justify-center num">
              {i + 1}
            </div>
            {i < steps.length - 1 && <div className="w-px flex-1 bg-line my-1" />}
          </div>
          <div className="flex-1 pb-2">
            <div className="text-sm font-medium text-ink">{s.title || `步骤 ${i + 1}`}</div>
            {s.body && (
              <div className="mt-1 text-sm text-muted bg-paper/70 rounded-lg px-3 py-2 border border-line/60">
                <M tex={s.body} block={s.body.length > 60} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// —— 搜索框 ——
export function SearchBox({ value, onChange, placeholder = '搜索…', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm">🔍</span>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-3 py-2 rounded-lg border border-line bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
      />
    </div>
  )
}

// —— 空状态 ——
export function Empty({ text = '暂无数据' }) {
  return <div className="py-12 text-center text-muted text-sm">{text}</div>
}

// ================= 可视化图表 =================

const RADAR_COLORS = ['#c1705f', '#5b7fa6', '#6a9b7e']

export function MasteryRadar({ data, height = 260 }) {
  // data: [{subject, value, fullMark?}]
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="#e7e4dd" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#6d7783', fontSize: 12 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9aa3ad', fontSize: 10 }} />
        <Radar name="掌握度" dataKey="value" stroke="#44618d" fill="#44618d" fillOpacity={0.28} />
      </RadarChart>
    </ResponsiveContainer>
  )
}

export function WeightBar({ data, height = 220, color = '#44618d', xKey = 'name', yKey = 'value', unit = '%' }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barCategoryGap="22%">
        <CartesianGrid strokeDasharray="3 3" stroke="#eeeae2" vertical={false} />
        <XAxis dataKey={xKey} tick={{ fill: '#6d7783', fontSize: 11 }} interval={0} angle={-18} textAnchor="end" height={52} />
        <YAxis tick={{ fill: '#9aa3ad', fontSize: 11 }} unit="" />
        <Tooltip
          contentStyle={{ background: '#fff', border: '1px solid #e7e4dd', borderRadius: 10, fontSize: 12 }}
          formatter={(v) => [`${v}${unit}`, yKey === 'value' ? '占比' : yKey]}
        />
        <Bar dataKey={yKey} fill={color} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function MultiBar({ data, height = 240, bars }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barCategoryGap="18%">
        <CartesianGrid strokeDasharray="3 3" stroke="#eeeae2" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: '#6d7783', fontSize: 11 }} interval={0} />
        <YAxis tick={{ fill: '#9aa3ad', fontSize: 11 }} />
        <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e7e4dd', borderRadius: 10, fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {bars.map(b => <Bar key={b.key} dataKey={b.key} name={b.name} fill={b.color} radius={[5, 5, 0, 0]} />)}
      </BarChart>
    </ResponsiveContainer>
  )
}

export function TrendLine({ data, height = 240, lines, yDomain }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eeeae2" />
        <XAxis dataKey="name" tick={{ fill: '#6d7783', fontSize: 11 }} />
        <YAxis domain={yDomain || ['auto', 'auto']} tick={{ fill: '#9aa3ad', fontSize: 11 }} />
        <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e7e4dd', borderRadius: 10, fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {lines.map(l => (
          <Line key={l.key} type="monotone" dataKey={l.key} name={l.name} stroke={l.color} strokeWidth={2.4} dot={{ r: 3.5 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}

export function DonutChart({ data, height = 240, centerLabel }) {
  // data: [{name, value, color}]
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="56%" outerRadius="82%" paddingAngle={3}>
            {data.map((d, i) => <Cell key={i} fill={d.color || RADAR_COLORS[i % RADAR_COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e7e4dd', borderRadius: 10, fontSize: 12 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
      {centerLabel && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-2xl font-semibold text-ink num">{centerLabel.value}</div>
            <div className="text-xs text-muted">{centerLabel.label}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export function Heatmap({ rows, cols, value, colLabel = '', rowLabel = '' }) {
  // rows: string[], cols: string[], value(r,c) => 0..5 intensity
  const shades = ['#f2f0ea', '#dfe7f0', '#b9c9dc', '#7d98ba', '#5b7fa6', '#3d5a7c']
  return (
    <div className="overflow-x-auto">
      <table className="text-xs">
        <thead>
          <tr>
            <th className="text-left font-medium text-muted py-2 pr-3 whitespace-nowrap">{rowLabel}</th>
            {cols.map(c => <th key={c} className="px-2 py-2 font-medium text-muted whitespace-nowrap">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={r}>
              <td className="pr-3 py-1.5 text-ink whitespace-nowrap max-w-[180px] truncate">{r}</td>
              {cols.map((c, ci) => {
                const v = value(ri, ci)
                return (
                  <td key={c} className="px-1.5 py-1.5">
                    <div
                      className="w-9 h-7 rounded-md flex items-center justify-center num"
                      style={{ background: shades[v] || shades[0], color: v >= 4 ? '#fff' : '#6d7783' }}
                      title={`${r} × ${c}: ${v}`}
                    >
                      {v}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center gap-2 mt-3 text-xs text-muted">
        <span>{colLabel && `${colLabel} 出现强度`}</span>
        <div className="flex gap-1">
          {shades.map((s, i) => <div key={i} className="w-6 h-3.5 rounded" style={{ background: s }} />)}
        </div>
        <span>0 → 5</span>
      </div>
    </div>
  )
}
