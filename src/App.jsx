import React, { useState, useEffect } from 'react'
import Overview from './modules/Overview'
import Knowledge from './modules/Knowledge'
import Cases from './modules/Cases'
import Formulas from './modules/Formulas'
import PastExams from './modules/PastExams'
import Hotspots from './modules/Hotspots'
import Methods from './modules/Methods'
import CrossChapter from './modules/CrossChapter'
import MockExam from './modules/MockExam'
import WrongBook from './modules/WrongBook'
import AITutor from './modules/AITutor'
import StudyPath from './modules/StudyPath'
import { WRONG_SEEDS } from './data/practice'

const NAV = [
  {
    group: '知识整合',
    items: [
      { key: 'knowledge', no: '01', name: '综合知识体系' },
      { key: 'formulas', no: '03', name: '公式与定理库' },
      { key: 'methods', no: '06', name: '典型题型方法' },
    ],
  },
  {
    group: '实战训练',
    items: [
      { key: 'cases', no: '02', name: '综合实战案例库' },
      { key: 'exams', no: '04', name: '历年真题数据库' },
      { key: 'hotspots', no: '05', name: '高频考点突破' },
      { key: 'cross', no: '07', name: '跨章节综合题' },
    ],
  },
  {
    group: '评测诊断',
    items: [
      { key: 'mock', no: '08', name: '限时模拟考试' },
      { key: 'wrong', no: '09', name: '错题管理诊断' },
    ],
  },
  {
    group: '智能辅导',
    items: [
      { key: 'ai', no: '10', name: 'AI 数学辅导' },
      { key: 'path', no: '11', name: '学习路径报告' },
    ],
  },
]

const TITLES = {
  overview: '实验室概览',
  knowledge: '01 · 综合知识体系',
  cases: '02 · 综合实战案例库',
  formulas: '03 · 公式与定理库',
  exams: '04 · 历年真题数据库',
  hotspots: '05 · 高频考点突破',
  methods: '06 · 典型题型方法',
  cross: '07 · 跨章节综合题',
  mock: '08 · 限时模拟考试',
  wrong: '09 · 错题管理诊断',
  ai: '10 · AI 数学辅导',
  path: '11 · 学习路径报告',
}

export default function App() {
  const [route, setRoute] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [wrongs, setWrongs] = useState(() => {
    try {
      const saved = localStorage.getItem('math3-wrongs')
      return saved ? JSON.parse(saved) : WRONG_SEEDS
    } catch {
      return WRONG_SEEDS
    }
  })

  useEffect(() => {
    try { localStorage.setItem('math3-wrongs', JSON.stringify(wrongs)) } catch { /* ignore */ }
  }, [wrongs])

  function nav(key) {
    setRoute(key)
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function addWrong(entry) {
    setWrongs(ws => [entry, ...ws])
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* 移动端顶栏 */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center gap-3 px-4 py-3 bg-card border-b border-line">
        <button
          onClick={() => setSidebarOpen(o => !o)}
          className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-muted"
        >
          ☰
        </button>
        <div className="flex-1">
          <div className="text-sm font-semibold text-ink">{TITLES[route]}</div>
          <div className="text-[10px] text-muted">研究生数学三 · 复习实验室</div>
        </div>
      </div>

      {/* 侧边栏 */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-line flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0 shadow-lift' : '-translate-x-full'
        }`}
      >
        {/* 品牌 */}
        <div className="px-5 py-5 border-b border-line">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-[#6a9b7e] text-white flex items-center justify-center text-lg font-semibold">
              ∑
            </div>
            <div>
              <div className="text-sm font-semibold text-ink leading-tight">数学三复习实验室</div>
              <div className="text-[10px] text-muted mt-0.5">AI Tutoring WebApp · v1.0</div>
            </div>
          </div>
          <div className="mt-3.5 flex gap-1.5">
            <span className="flex-1 h-1 rounded-full bg-[#c1705f]" title="微积分 56%" />
            <span className="flex-1 h-1 rounded-full bg-[#5b7fa6]" title="线代 22%" />
            <span className="flex-1 h-1 rounded-full bg-[#6a9b7e]" title="概率 22%" />
          </div>
          <div className="mt-1.5 flex justify-between text-[9px] text-muted num">
            <span>微积分 56%</span><span>线代 22%</span><span>概率 22%</span>
          </div>
        </div>

        {/* 导航 */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <button
            onClick={() => nav('overview')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors ${
              route === 'overview' ? 'bg-primary text-white shadow-soft' : 'text-ink hover:bg-primary-softer'
            }`}
          >
            <span className="text-base">◈</span>
            <span className="font-medium">实验室概览</span>
          </button>

          {NAV.map(section => (
            <div key={section.group} className="mt-5">
              <div className="px-3 mb-1.5 text-[10px] font-medium text-muted tracking-wider">{section.group}</div>
              <div className="space-y-0.5">
                {section.items.map(it => (
                  <button
                    key={it.key}
                    onClick={() => nav(it.key)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                      route === it.key
                        ? 'bg-primary-soft text-primary font-medium border border-primary/20'
                        : 'text-ink/80 hover:bg-primary-softer border border-transparent'
                    }`}
                  >
                    <span className={`text-[11px] num font-semibold w-5 ${route === it.key ? 'text-primary' : 'text-muted'}`}>
                      {it.no}
                    </span>
                    <span>{it.name}</span>
                    {it.key === 'wrong' && wrongs.length > 0 && (
                      <span className="ml-auto px-1.5 py-0.5 rounded-full bg-[#faeeee] text-[#b0524f] text-[10px] num">
                        {wrongs.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* 底部 */}
        <div className="px-4 py-3.5 border-t border-line">
          <div className="rounded-lg bg-paper/70 border border-line/70 px-3 py-2.5">
            <div className="text-[10px] text-muted">学习进度</div>
            <div className="mt-1 h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-[#6a9b7e]" style={{ width: '38%' }} />
            </div>
            <div className="mt-1.5 text-[10px] text-muted flex justify-between">
              <span>强化阶段</span>
              <span className="num">38%</span>
            </div>
          </div>
        </div>
      </aside>

      {/* 遮罩 */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/20 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* 主内容 */}
      <main className="lg:ml-64">
        <div className="max-w-[1180px] mx-auto px-5 lg:px-8 py-7">
          {/* 面包屑 */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-muted mb-5">
            <span>研究生数学三</span>
            <span>/</span>
            <span className="text-primary font-medium">{TITLES[route]}</span>
            <span className="ml-auto flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-prob" />
              本地学习模式 · 数据仅保存在浏览器
            </span>
          </div>

          {route === 'overview' && <Overview onNav={nav} />}
          {route === 'knowledge' && <Knowledge />}
          {route === 'cases' && <Cases />}
          {route === 'formulas' && <Formulas />}
          {route === 'exams' && <PastExams />}
          {route === 'hotspots' && <Hotspots />}
          {route === 'methods' && <Methods />}
          {route === 'cross' && <CrossChapter />}
          {route === 'mock' && <MockExam onWrong={addWrong} />}
          {route === 'wrong' && <WrongBook wrongs={wrongs} setWrongs={setWrongs} />}
          {route === 'ai' && <AITutor />}
          {route === 'path' && <StudyPath wrongs={wrongs} />}

          {/* 页脚 */}
          <footer className="mt-12 pt-6 border-t border-line text-xs text-muted flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>研究生数学三 · 综合复习与 AI 智能辅导 WebApp 实验室</span>
            <span className="opacity-60">|</span>
            <span>知识梳理 → 专题突破 → 真题演练 → 智能诊断</span>
            <span className="ml-auto opacity-70">Vite · React · Tailwind CSS</span>
          </footer>
        </div>
      </main>
    </div>
  )
}
