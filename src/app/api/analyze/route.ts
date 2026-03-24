import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

// AI API 配置
// 你可以替换为其他 API 地址
const AI_API_URL = process.env.AI_API_URL || 'https://api.siliconflow.cn/v1/chat/completions'
const AI_API_KEY = process.env.AI_API_KEY || ''
const AI_MODEL = process.env.AI_MODEL || 'Qwen/Qwen2.5-7B-Instruct'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, examType } = body

    if (!prompt) {
      return NextResponse.json({ error: '请提供分析内容' }, { status: 400 })
    }

    // 如果没有配置 API Key，返回模拟数据用于演示
    if (!AI_API_KEY) {
      console.log('未配置 API Key，返回演示数据')
      return NextResponse.json(getMockData(examType))
    }

    // 调用 AI API
    const response = await axios.post(
      AI_API_URL,
      {
        model: AI_MODEL,
        messages: [
          {
            role: 'system',
            content: '你是一位专业的教育分析师，擅长分析学生的错题原因并给出改进建议。请用中文回复。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${AI_API_KEY}`
        },
        timeout: 60000
      }
    )

    const content = response.data.choices?.[0]?.message?.content || ''

    // 尝试解析 JSON
    try {
      // 提取 JSON 部分
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0])
        return NextResponse.json(parsed)
      }
      throw new Error('无法解析 AI 返回的内容')
    } catch (parseError: any) {
      console.error('JSON 解析错误:', parseError)
      return NextResponse.json({ 
        error: 'AI 返回格式有误，请重试',
        raw: content.substring(0, 500)
      }, { status: 500 })
    }

  } catch (error: any) {
    console.error('API 错误:', error.response?.data || error.message)
    return NextResponse.json({ 
      error: error.response?.data?.error?.message || error.message || '分析失败'
    }, { status: 500 })
  }
}

// 演示数据
function getMockData(examType: string) {
  const subjectNames: Record<string, string> = {
    math: '数学',
    physics: '物理',
    chemistry: '化学',
    english: '英语',
    chinese: '语文',
  }
  
  const subject = subjectNames[examType] || examType

  return {
    summary: `本次${subject}考试失分主要集中在基础概念理解和计算细节上，建议加强公式记忆和审题训练。`,
    reasons: [
      {
        type: 'knowledge',
        label: '知识漏洞',
        percentage: 45,
        count: 3,
        description: '对核心概念理解不深，公式运用不熟练'
      },
      {
        type: 'careless',
        label: '粗心大意',
        percentage: 30,
        count: 2,
        description: '审题不仔细，计算过程中容易出错'
      },
      {
        type: 'method',
        label: '方法不对',
        percentage: 15,
        count: 1,
        description: '解题思路不清晰，未选择最优解法'
      },
      {
        type: 'time',
        label: '时间不够',
        percentage: 10,
        count: 1,
        description: '做题速度慢，后面题目时间不足'
      }
    ],
    weakPoints: [
      {
        knowledge: '一元二次方程',
        score: 40,
        suggestion: '建议复习求根公式和根与系数的关系'
      },
      {
        knowledge: '函数图像分析',
        score: 55,
        suggestion: '多做函数图像变换的练习题'
      },
      {
        knowledge: '几何证明',
        score: 65,
        suggestion: '掌握常见几何定理的运用技巧'
      }
    ],
    suggestions: [
      {
        type: 'knowledge',
        title: '📚 巩固基础知识',
        content: '建议每天花30分钟复习课本核心概念，重点记忆公式。可以制作知识点卡片，利用碎片时间学习。'
      },
      {
        type: 'careless',
        title: '🔍 培养审题习惯',
        content: '做题时养成划重点的习惯，审题至少读两遍。准备一个错题本，记录因粗心导致的错误，定期翻阅提醒自己。'
      },
      {
        type: 'method',
        title: '💡 掌握解题技巧',
        content: '学习不同题型的解题套路，总结常见问题的最优解法。可以参考教辅书中的解题技巧总结。'
      },
      {
        type: 'time',
        title: '⏰ 提高做题速度',
        content: '进行限时训练，模拟考试环境。先易后难，遇到难题先跳过，确保会做的题不丢分。'
      }
    ]
  }
}
