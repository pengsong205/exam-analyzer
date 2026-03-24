'use client'

import { useState } from 'react'

interface AnalysisResult {
  summary: string
  reasons: {
    type: string
    label: string
    percentage: number
    count: number
    description: string
  }[]
  weakPoints: {
    knowledge: string
    score: number
    suggestion: string
  }[]
  suggestions: {
    type: string
    title: string
    content: string
  }[]
}

const COLORS: Record<string, string> = {
  knowledge: '#EF4444',
  careless: '#F59E0B',
  method: '#3B82F6',
  time: '#8B5CF6',
}

export default function Home() {
  const [examType, setExamType] = useState('math')
  const [questionText, setQuestionText] = useState('')
  const [errorAnswer, setErrorAnswer] = useState('')
  const [correctAnswer, setCorrectAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState('')

  const examTypes = [
    { value: 'math', label: '数学', icon: '📐' },
    { value: 'physics', label: '物理', icon: '⚡' },
    { value: 'chemistry', label: '化学', icon: '🧪' },
    { value: 'english', label: '英语', icon: '📝' },
    { value: 'chinese', label: '语文', icon: '📚' },
  ]

  const analyzeError = async () => {
    if (!questionText.trim()) {
      setError('请输入错题内容')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: '', examType })
      })

      const data = await response.json()
      
      if (data.error) {
        throw new Error(data.error)
      }

      setResult(data)
    } catch (err: any) {
      setError(err.message || '分析失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'system-ui,sans-serif' }}>
      <header style={{ textAlign: 'center', padding: '40px 20px', background: 'linear-gradient(135deg, #4F46E5, #818CF8)', color: 'white', borderRadius: '16px', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🎯 AI 失分原因分析器</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>智能分析考试失分原因，精准定位薄弱知识点</p>
      </header>

      <div style={{ background: 'white', borderRadius: '12px', padding: '24px', marginBottom: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>📚 考试科目</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {examTypes.map(type => (
              <button
                key={type.value}
                onClick={() => setExamType(type.value)}
                style={{
                  padding: '10px 20px',
                  border: examType === type.value ? '2px solid #4F46E5' : '2px solid #E2E8F0',
                  borderRadius: '8px',
                  background: examType === type.value ? '#EEF2FF' : 'white',
                  cursor: 'pointer',
                  fontSize: '16px',
                }}
              >
                {type.icon} {type.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>📝 错题题目内容</label>
          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="请输入错题题目内容...\n\n例如：已知二次函数 y = ax² + bx + c，当 x=1 时，y=2；x=2 时，y=3。求 a, b, c 的值。"
            style={{ width: '100%', minHeight: '150px', padding: '12px 16px', border: '2px solid #E2E8F0', borderRadius: '8px', fontSize: '16px', fontFamily: 'inherit', resize: 'vertical' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>❌ 你的答案</label>
            <input
              type="text"
              value={errorAnswer}
              onChange={(e) => setErrorAnswer(e.target.value)}
              placeholder="填写你当时的答案"
              style={{ width: '100%', padding: '12px 16px', border: '2px solid #E2E8F0', borderRadius: '8px', fontSize: '16px' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>✅ 正确答案</label>
            <input
              type="text"
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              placeholder="填写正确答案"
              style={{ width: '100%', padding: '12px 16px', border: '2px solid #E2E8F0', borderRadius: '8px', fontSize: '16px' }}
            />
          </div>
        </div>

        <button 
          onClick={analyzeError}
          disabled={loading || !questionText.trim()}
          style={{ width: '100%', padding: '14px 28px', background: loading ? '#9CA3AF' : '#4F46E5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          {loading ? '🔄 AI 正在分析中...' : '✨ 开始智能分析'}
        </button>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', background: '#FEF2F2', borderRadius: '8px', color: '#DC2626' }}>
            ⚠️ {error}
          </div>
        )}
      </div>

      {result && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>📊 失分原因分布</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {result.reasons.map((reason, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: '600' }}>{reason.label}</span>
                    <span>{reason.percentage}%</span>
                  </div>
                  <div style={{ height: '24px', background: '#E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${reason.percentage}%`, background: COLORS[reason.type] || '#4F46E5', borderRadius: '4px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>📈 薄弱知识点</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {result.weakPoints.map((point, idx) => (
                <div key={idx} style={{ padding: '12px', background: '#F8FAFC', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: '600' }}>{point.knowledge}</span>
                    <span style={{ color: point.score < 60 ? '#EF4444' : '#10B981' }}>{point.score}%</span>
                  </div>
                  <div style={{ height: '8px', background: '#E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${point.score}%`, background: point.score < 60 ? '#EF4444' : '#10B981', borderRadius: '4px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ gridColumn: '1 / -1', background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>📋 分析总结</h3>
            <p style={{ fontSize: '18px', color: '#4F46E5', fontWeight: '600', marginBottom: '20px' }}>
              {result.summary}
            </p>
          </div>

          <div style={{ gridColumn: '1 / -1', background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>💡 针对性提分建议</h3>
            {result.suggestions.map((suggestion, idx) => (
              <div key={idx} style={{ padding: '16px', background: '#F8FAFC', borderLeft: '4px solid #4F46E5', marginBottom: '12px', borderRadius: '0 8px 8px 0' }}>
                <h4 style={{ marginBottom: '8px', color: '#4F46E5' }}>{suggestion.title}</h4>
                <p>{suggestion.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
