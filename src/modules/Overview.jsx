import React from 'react'
import { Card, SectionHeader, StatStrip, Progress, MasteryRadar, WeightBar, DonutChart, TrendLine, Tag, M } from '../ui'
import { SUBJECTS } from '../data/core'
import { PATH_PHASES } from '../data/practice'

const MODULES = [
  { no: '01', key: 'knowledge', name: '综合知识体系', desc: '三大学科知识结构 · 章节关联导航', color: '#5b7fa6' },
  { no: '02', key: 'cases', name: '综合实战案例库', desc: '六大典型考研综合案例', color: '#c1705f' },
  { no: '03', key: 'formulas', name: '核心公式与定理', desc: '公式 · 定理 · 推导 · 适用条件', color: '#c08a3e' },
  { no: '04', key: 'exams', name: '历年真题数据库', desc: '按年份 / 章节 / 知识点检索', color: '#5b7fa6' },
  { no: '05', key: 'hotspots', name: '高频考点突破', desc: '重点 · 难点 · 常考形式', color: '#c1705f' },
  { no: '06', key: 'methods', name: '典型题型与方法', desc: '极限 · 积分 · 矩阵 · 分布套路', color: '#c08a3e' },
  { no: '07', key: 'cross', name: '跨章节综合训练', desc: '多知识点融合的综合题', color: '#6a9b7e' },
  { no: '08', key: 'mock', name: '限时模拟考试', desc: '组卷 · 答题 · 自动判分 · 成绩分析', color: '#44618d' },
  { no: '09', key: 'wrong', name: '错题管理诊断', desc: '错因分析 · 薄弱点报告', color: '#c1705f' },
  { no: '10', key: 'ai', name: 'AI 数学辅导', desc: '解题提示 · 公式推导 · 个性化答疑', color: '#6a9b7e' },
  { no: '11', key: 'path', name: '学习路径与报告', desc: '阶段计划 · 复习报告导出', color: '#44618d' },
]

const scoreTrend = [
  { name: 'W1', score: 42, target: 90 },
  { name: 'W2', score: 48, target: 90 },
  { name: 'W3', score: 55, target: 90 },
  { name: 'W4', score: 53, target: 90 },
  { name: 'W5', score: 61, target: 90 },
  { name: 'W6', score: 68, target: 90 },
  { name: 'W7', score: 72, target: 90 },
  { name: 'W8', score: 78, target: 90 },
]

const timeSplit = [
  { name: '微积分', value: 52, color: '#c1705f' },
  { name: '线性代数', value: 24, color: '#5b7fa6' },
  { name: '概率统计', value: 24, color: '#6a9b7e' },
]

const LOOP = [
  { label: '知识梳理', desc: '体系化整合', key: 'knowledge' },
  { label: '专题突破', desc: '高频考点强化', key: 'hotspots' },
  { label: '真题演练', desc: '成套限时训练', key: 'exams' },
  { label: '智能诊断', desc: '错因与路径', key: 'wrong' },
]

export default function Overview({ onNav }) {
  return (
    <div className="fade-up space-y-8">
      {/* Hero */}
      <div className="rounded-2xl border border-line bg-gradient-to-br from-white via-white to-primary-softer/70 p-7 shadow-soft">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-primary font-medium">
              <span className="px-2 py-0.5 rounded-md bg-primary text-white num">LAB 05</span>
              研究生入学考试 · 数学（三）
            </div>
            <h1 className="mt-3 text-[26px] leading-snug font-semibold text-ink">
              综合复习与 AI 智能辅导实验室
            </h1>
            <p className="mt-2.5 text-sm text-muted leading-relaxed">
              以微积分、线性代数、概率论与数理统计三大知识体系为基础，构建集知识整合、考点分析、真题训练、
              综合测评和 AI 智能辅导于一体的交互式学习平台——从知识梳理、专题突破、真题演练到智能诊断的完整复习闭环。
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag tone="calc">微积分 56%</Tag>
              <Tag tone="linalg">线性代数 22%</Tag>
              <Tag tone="prob">概率统计 22%</Tag>
              <Tag tone="amber">11 个功能模块</Tag>
            </div>
          </div>
          <StatStrip
            className="min-w-[300px] flex-1"
            items={[
              { label: '知识章节', value: '20' },
              { label: '公式定理', value: '28' },
              { label: '真题归档', value: '28' },
              { label: '综合案例', value: '6' },
            ]}
          />
        </div>
      </div>

      {/* 复习闭环 */}
      <Card className="p-6">
        <SectionHeader no="FLOW" title="复习闭环" sub="四个阶段循环推进，形成从分散知识到系统解题能力的转化" />
        <div className="flex flex-wrap items-stretch gap-3">
          {LOOP.map((s, i) => (
            <React.Fragment key={s.label}>
              <button
                onClick={() => onNav(s.key)}
                className="flex-1 min-w-[150px] rounded-xl border border-line bg-paper/60 px-4 py-4 text-left transition-all hover:border-primary/50 hover:shadow-soft"
              >
                <div className="text-xs text-primary num font-semibold">STEP {i + 1}</div>
                <div className="mt-1 font-medium text-ink">{s.label}</div>
                <div className="mt-0.5 text-xs text-muted">{s.desc}</div>
              </button>
              {i < LOOP.length - 1 && (
                <div className="flex items-center text-primary/60 text-xl">→</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>

      {/* 图表切片区 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5">
          <SectionHeader no="01" title="知识掌握度" sub="基于近期训练数据的综合评估" />
          <MasteryRadar data={[
            { subject: '微积分', value: 72 },
            { subject: '线性代数', value: 65 },
            { subject: '概率统计', value: 58 },
            { subject: '计算能力', value: 70 },
            { subject: '证明能力', value: 52 },
            { subject: '应用建模', value: 60 },
          ]} />
        </Card>
        <Card className="p-5">
          <SectionHeader no="02" title="分值结构" sub="数学三试卷分值占比" />
          <DonutChart data={timeSplit} centerLabel={{ value: '150', label: '总分' }} />
          <div className="mt-2 space-y-2">
            {SUBJECTS.map(s => (
              <Progress key={s.id} value={s.weight} color={s.color} label={`${s.name}（${s.weight}% · ${Math.round(s.weight * 1.5)}分）`} />
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <SectionHeader no="03" title="阶段测评趋势" sub="近 8 周模考得分（百分制折算）" />
          <TrendLine
            data={scoreTrend}
            yDomain={[0, 100]}
            lines={[
              { key: 'score', name: '模考得分', color: '#44618d' },
              { key: 'target', name: '目标线', color: '#c9cdd4' },
            ]}
          />
        </Card>
      </div>

      {/* 11 模块入口 */}
      <div>
        <SectionHeader no="NAV" title="11 个功能模块" sub="知识梳理 → 专题突破 → 真题演练 → 智能诊断，点击进入对应实验室" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map(m => (
            <button
              key={m.key}
              onClick={() => onNav(m.key)}
              className="group text-left bg-card rounded-xl border border-line shadow-soft p-5 transition-all hover:shadow-lift hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-white text-sm font-semibold num"
                  style={{ background: m.color }}
                >
                  {m.no}
                </span>
                <div>
                  <div className="font-medium text-ink group-hover:text-primary transition-colors">{m.name}</div>
                  <div className="text-xs text-muted mt-0.5">{m.desc}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 复习阶段预览 */}
      <Card className="p-6">
        <SectionHeader no="PLAN" title="四阶段复习路线" sub="按周推进的备考节奏（详见模块 11 学习路径与复习报告）" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {PATH_PHASES.map((p, i) => (
            <div key={p.id} className="rounded-xl border border-line p-4" style={{ borderTop: `3px solid ${p.color}` }}>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted num">{p.weeks}</span>
                <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: `${p.color}1a`, color: p.color }}>
                  阶段 {i + 1}
                </span>
              </div>
              <div className="mt-2 font-medium text-ink">{p.name}</div>
              <div className="mt-1.5 text-xs text-muted leading-relaxed">{p.goal}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* 起步建议 */}
      <Card className="p-6">
        <SectionHeader no="TIP" title="今日建议" sub="根据当前掌握度自动生成" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl bg-[#f9eeeb] border border-[#f0d9d2] p-4">
            <div className="font-medium text-[#a95845]">优先补强 · 证明能力</div>
            <div className="mt-1.5 text-muted leading-relaxed">中值定理与不等式证明得分率偏低，建议先看模块 06 的"中值定理证明构造法"。</div>
          </div>
          <div className="rounded-xl bg-[#eaf1f7] border border-[#d4e2ee] p-4">
            <div className="font-medium text-[#44617f]">保持手感 · 每日一练</div>
            <div className="mt-1.5 text-muted leading-relaxed">在模块 08 完成一次限时小测（12 题 · 25 分钟），维持计算稳定度。</div>
          </div>
          <div className="rounded-xl bg-[#ecf4ef] border border-[#d5e7dc] p-4">
            <div className="font-medium text-[#4d7a63]">公式回顾 · 数字特征</div>
            <div className="mt-1.5 text-muted leading-relaxed">常见分布的期望方差是秒答拿分点，去模块 03 过一遍 F24 公式卡。</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
