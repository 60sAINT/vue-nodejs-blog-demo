// CommonJS 模块系统 (require) - Node.js 默认
const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3001

// ===== 中间件 (Middleware) =====
// 每个中间件都是 (req, res, next) => void
// next() 调用下一个中间件，形成"洋葱模型"

// 1. CORS 跨域中间件 - 允许前端访问（开发环境允许所有来源）
app.use(cors())

// 2. JSON 解析中间件 - 解析 req.body
app.use(express.json())

// 3. 自定义日志中间件 - 演示 next() 机制
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
  next() // 不调用 next() 请求会卡住
})

// ===== 内存数据库 (模拟) =====
let blogs = [
  { id: 1, title: 'Vue3 响应式原理', content: 'Vue3 使用 Proxy 替代 Object.defineProperty，支持 Map/Set，性能更好。', author: '小明', createdAt: '2024-01-01' },
  { id: 2, title: 'Node.js 事件循环', content: 'Node.js 是单线程的，通过事件循环处理异步操作。事件循环分为多个阶段。', author: '小红', createdAt: '2024-01-02' },
  { id: 3, title: 'Pinia vs Vuex', content: 'Pinia 是 Vue3 官方推荐的状态管理库，比 Vuex 更简洁，支持 TypeScript。', author: '小李', createdAt: '2024-01-03' },
]
let nextId = 4

// ===== RESTful API =====
// GET    /api/blogs      - 获取所有博客
// GET    /api/blogs/:id  - 获取单篇博客
// POST   /api/blogs      - 创建博客
// PUT    /api/blogs/:id  - 更新博客
// DELETE /api/blogs/:id  - 删除博客

// 获取所有博客
app.get('/api/blogs', (req, res) => {
  res.json({ success: true, data: blogs })
})

// 获取单篇博客
app.get('/api/blogs/:id', (req, res) => {
  const blog = blogs.find(b => b.id === parseInt(req.params.id))
  if (!blog) return res.status(404).json({ success: false, message: '博客不存在' })
  res.json({ success: true, data: blog })
})

// 创建博客
app.post('/api/blogs', (req, res) => {
  const { title, content, author } = req.body
  if (!title || !content) {
    return res.status(400).json({ success: false, message: '标题和内容不能为空' })
  }
  const blog = { id: nextId++, title, content, author: author || '匿名', createdAt: new Date().toISOString().split('T')[0] }
  blogs.push(blog)
  res.status(201).json({ success: true, data: blog })
})

// 更新博客
app.put('/api/blogs/:id', (req, res) => {
  const index = blogs.findIndex(b => b.id === parseInt(req.params.id))
  if (index === -1) return res.status(404).json({ success: false, message: '博客不存在' })
  blogs[index] = { ...blogs[index], ...req.body }
  res.json({ success: true, data: blogs[index] })
})

// 删除博客
app.delete('/api/blogs/:id', (req, res) => {
  const index = blogs.findIndex(b => b.id === parseInt(req.params.id))
  if (index === -1) return res.status(404).json({ success: false, message: '博客不存在' })
  blogs.splice(index, 1)
  res.json({ success: true, message: '删除成功' })
})

// ===== 错误处理中间件 (4个参数) =====
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ success: false, message: '服务器内部错误' })
})

app.listen(PORT, () => {
  console.log(`✅ 后端服务运行在 http://localhost:${PORT}`)
})
