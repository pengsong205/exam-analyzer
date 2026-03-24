'use client'

import { useState } from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Brain, Clock, AlertTriangle, BookOpen, TrendingUp, Lightbulb, Upload, Sparkles } from 'lucide-react'
import axios from 'axios'

// 颜色配置
const COLORS = {
  knowledge: '#EF4444',
  careless: '#F59E0B',
  method: '#3B82F6',
  time: '#8B5CF6',
}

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
    { value: 'other', label: '其他', icon: '📋' },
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
      // 构建分析 prompt
      const prompt = `你是一位专业的教育分析师。请分析以下错题，找出失分原因并给出改进建议。

考试类型：${examTypes.find(t => t.value === examType)?.label || examType}

错题题目：${questionText}

错误答案：${errorAnswer || '未填写'}

正确答案：${correctAnswer || '未填写'}

请以 JSON 格式返回分析结果，格式如下：
{
  "summary": "总体分析摘要（50字以内）",
  "reasons": [
    {
      "type": "knowledge" | "careless" | "method" | "time",
      "label": "原因标签",
      "percentage": 百分比(数字),
      "count": 失分题数(数字),
      "description": "具体描述"
    }
  ],
  "weakPoints": [
    {
      "knowledge": "知识点名称",
      "score": 得分率(数字0-100),
      "suggestion": "改进建议"
    }
  ],
  "suggestions": [
    {
      "type": "knowledge" | "careless" | "method" | "time",
      "title": "建议标题",
      "content": "建议内容"
    }
  ]
}

请直接返回 JSON，不要有其他内容。`

      const response = await axios.post('/api/analyze', {
        prompt,
        examType,
      })

      if (response.data.error) {
        throw new Error(response.data.error)
      }

      setResult(response.data)
    } catch (err: any) {
      console.error('分析错误:', err)
      if (err.response?.data?.error) {
        setError(err.response.data.error)
      } else if (err.message === 'Network Error') {
        setError('无法连接到服务器，请确保后端服务已启动')
      } else {
        setError(err.message || '分析失败，请重试')
      }
    } finally {
      setLoading(false)
    }
  }

  const pieData = result?.reasons.map(r => ({
    name: r.label,
    value: r.percentage,
    type: r.type,
  })) || []

  return (
    <main className="container">
      <header className="header">
        <h1>🎯 AI 失分原因分析器</h1>
        <p>智能分析考试失分原因，精准定位薄弱知识点</p>
      </header>

      <div className="card">
        <div className="input-section">
          <label>📚 考试科目</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '8px' }}>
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

        <div className="input-section">
          <label>📝 错题题目内容</label>
          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="请输入错题题目内容...
例如：
已知二次函数 y = ax² + bx + c，当 x=1 时，y=2；x=2 时，y=3；x=3 时，y=6。求 a, b, c 的值。

你的错误答案：a=1, b=2, c=3"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="input-section">
            <label>❌ 你的答案</label>
            <input
              type="text"
              value={errorAnswer}
              onChange={(e) => setErrorAnswer(e.target.value)}
              placeholder="填写你当时的答案"
            />
          </div>

          <div className="input-section">
            <label>✅ 正确答案</label>
            <input
              type="text"
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              placeholder="填写正确答案"
            />
          </div>
        </div>

        <button 
          className="btn" 
          onClick={analyzeError}
          disabled={loading || !questionText.trim()}
          style={{ width: '100%', marginTop: '20px' }}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              AI 正在分析中...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              开始智能分析
            </>
          )}
        </button>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', background: '#FEF2F2', borderRadius: '8px', color: '#DC2626' }}>
            ⚠️ {error}
          </div>
        )}
      </div>

      {result && (
        <div className="results">
          <div className="card">
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PieChart size={20} /> 失分原因分布
            </h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.type as keyof typeof COLORS]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={20} /> 薄弱知识点
            </h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.weakPoints} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis type="category" dataKey="knowledge" width={100} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#4F46E5" name="得分率%" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <h3 style={{ marginBottom: '16px' }}>📋 分析总结</h3>
            <p style={{ fontSize: '18px', color: '#4F46E5', fontWeight: '600', marginBottom: '20px' }}>
              {result.summary}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              {result.reasons.map((reason, idx) => (
                <div key={idx} className="tag" style={{ 
                  background: COLORS[reason.type as keyof typeof COLORS] + '20',
                  color: COLORS[reason.type as keyof typeof COLORS],
                  padding: '12px 16px',
                  display: 'block',
                  borderRadius: '8px',
                }}>
                  <strong>{reason.label}</strong>: {reason.percentage}% ({reason.count}题)
                  <p style={{ marginTop: '8px', fontSize: '14px' }}>{reason.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lightbulb size={20} /> 针对性提分建议
            </h3>
            {result.suggestions.map((suggestion, idx) => (
              <div key={idx} className="suggestion-item">
                <h4 style={{ marginBottom: '8px', color: '#4F46E5' }}>
                  {suggestion.title}
                </h4>
                <p>{suggestion.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
