# 🎯 AI 失分原因分析器

智能分析考试失分原因，精准定位薄弱知识点，生成个性化提分方案。

![Preview](./preview.png)

## ✨ 功能特性

- 📝 多科目支持（数学、物理、化学、语文、英语等）
- 🔍 智能错题分析
- 📊 可视化数据报表（饼图、柱状图）
- 💡 个性化提分建议
- 🎯 知识点薄弱环节定位

## 🚀 快速部署

### 方式一：Vercel（推荐，免费）

1. **注册 Vercel**
   访问 [vercel.com](https://vercel.com) 并用 GitHub 账号注册

2. **Fork 本项目**
   点击项目右上角的 Fork 按钮

3. **部署**
   - 在 Vercel ダッシュボード 点击 "New Project"
   - 选择刚 Fork 的仓库
   - 点击 "Deploy"

4. **配置环境变量（可选）**
   - 如果使用默认演示数据，跳过此步
   - 在 Vercel 项目设置中添加：
     - `AI_API_KEY`: 你的 API Key
     - `AI_API_URL`: API 地址
     - `AI_MODEL`: 模型名称

### 方式二：本地运行

```bash
# 克隆项目
git clone <your-repo-url>
cd exam-analyzer

# 安装依赖
npm install

# 复制环境变量文件
cp .env.example .env.local

# 编辑 .env.local，填入你的 API Key
# 如果不填，会使用演示数据

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000

## 🔑 获取 API Key

### 硅基流动（推荐，国内访问快）

1. 访问 https://siliconflow.cn 注册账号
2. 进入控制台 → API 密钥
3. 创建新的 API Key
4. 复制到环境变量中

### OpenAI

1. 访问 https://platform.openai.com 注册账号
2. 进入 API Keys 页面
3. 创建新的 API Key
4. 复制到环境变量中

## 📝 使用说明

1. 选择考试科目
2. 输入错题内容（题目、你的答案、正确答案）
3. 点击"开始智能分析"
4. 查看分析结果和建议

## 🛠️ 技术栈

- **前端**: Next.js + React + TypeScript
- **图表**: Recharts
- **图标**: Lucide React
- **AI**: OpenAI API / 硅基流动 API

## 📄 许可证

MIT License
