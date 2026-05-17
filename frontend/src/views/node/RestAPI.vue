<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- RESTful 规范 -->
    <div v-if="activeTab==='rest'" class="lesson-card">
      <div class="lesson-title">RESTful API 设计规范</div>
      <div class="lesson-desc">
        REST 用 HTTP 方法（GET/POST/PUT/DELETE）+ 资源路径表达操作，无状态。
      </div>

      <div style="overflow-x:auto;margin-top:12px;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f3f4f6;">
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">HTTP 方法</th>
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">路径</th>
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">操作</th>
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">状态码</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in restTable" :key="row.method+row.path">
              <td style="padding:10px;border:1px solid #e5e7eb;">
                <span :style="`background:${row.color}20;color:${row.color};padding:2px 8px;border-radius:4px;font-family:monospace;font-weight:600;`">{{ row.method }}</span>
              </td>
              <td style="padding:10px;border:1px solid #e5e7eb;font-family:monospace;color:#6366f1;">{{ row.path }}</td>
              <td style="padding:10px;border:1px solid #e5e7eb;color:#374151;">{{ row.action }}</td>
              <td style="padding:10px;border:1px solid #e5e7eb;font-family:monospace;color:#6b7280;">{{ row.status }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="lesson-qa" style="margin-top:16px;">❓ 面试题：PUT 和 PATCH 的区别？<br>
        答：PUT 是全量更新（替换整个资源），PATCH 是部分更新（只更新指定字段）。本项目用 PUT 简化实现。</div>
    </div>

    <!-- CORS 跨域 -->
    <div v-if="activeTab==='cors'" class="lesson-card">
      <div class="lesson-title">CORS 跨域处理</div>
      <div class="lesson-desc">
        浏览器同源策略阻止跨域请求。后端通过设置响应头 <code>Access-Control-Allow-Origin</code> 允许跨域。
      </div>
      <div class="lesson-qa">❓ 面试题：什么是 CORS 预检请求（preflight）？<br>
        答：非简单请求（如 PUT/DELETE 或自定义 Header）会先发 OPTIONS 请求询问服务器是否允许，服务器返回允许后才发真正的请求。</div>

      <pre class="code-block" style="margin-top:12px;">{{ corsCode }}</pre>
    </div>

    <!-- 错误处理 -->
    <div v-if="activeTab==='error'" class="lesson-card">
      <div class="lesson-title">错误处理最佳实践</div>
      <div class="lesson-desc">
        统一错误处理：使用 try/catch + 错误中间件，返回标准格式的错误响应。
      </div>

      <pre class="code-block" style="margin-top:12px;">{{ errorCode }}</pre>

      <div style="margin-top:16px;">
        <div class="editor-label" style="margin-bottom:8px;">本项目 API 响应格式</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div>
            <p style="font-size:12px;color:#16a34a;font-weight:600;margin-bottom:4px;">✅ 成功响应</p>
            <pre class="code-block" style="font-size:12px;">{{ successResp }}</pre>
          </div>
          <div>
            <p style="font-size:12px;color:#dc2626;font-weight:600;margin-bottom:4px;">❌ 错误响应</p>
            <pre class="code-block" style="font-size:12px;">{{ errorResp }}</pre>
          </div>
        </div>
      </div>
    </div>

    <!-- 实时测试 -->
    <div v-if="activeTab==='test'" class="lesson-card">
      <div class="lesson-title">🧪 实时 API 测试</div>
      <div class="lesson-desc">直接测试本项目的后端 API（需要后端服务运行在 3001 端口）</div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
        <div v-for="api in apiList" :key="api.label" style="display:flex;align-items:center;gap:8px;">
          <span :style="`background:${api.color}20;color:${api.color};padding:2px 8px;border-radius:4px;font-family:monospace;font-size:12px;font-weight:600;width:60px;text-align:center;`">{{ api.method }}</span>
          <code style="font-size:13px;color:#6366f1;flex:1;">{{ api.path }}</code>
          <button class="btn btn-secondary btn-sm" @click="testApi(api)">测试</button>
        </div>
      </div>

      <div v-if="apiResult" style="margin-top:12px;">
        <div class="editor-label" style="margin-bottom:4px;">响应结果</div>
        <pre class="code-block" style="font-size:12px;max-height:200px;overflow-y:auto;">{{ apiResult }}</pre>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'rest', label: 'RESTful 规范' },
  { id: 'cors', label: 'CORS 跨域' },
  { id: 'error', label: '错误处理' },
  { id: 'test', label: '🧪 API 测试' },
]
const activeTab = ref('rest')

const restTable = [
  { method: 'GET', path: '/api/blogs', action: '获取所有博客', status: '200 OK', color: '#16a34a' },
  { method: 'GET', path: '/api/blogs/:id', action: '获取单篇博客', status: '200 / 404', color: '#16a34a' },
  { method: 'POST', path: '/api/blogs', action: '创建博客', status: '201 Created', color: '#2563eb' },
  { method: 'PUT', path: '/api/blogs/:id', action: '更新博客（全量）', status: '200 OK', color: '#d97706' },
  { method: 'DELETE', path: '/api/blogs/:id', action: '删除博客', status: '200 OK', color: '#dc2626' },
]

const corsCode = `// Express 处理 CORS
const cors = require('cors')

// 方式1：允许所有来源（开发环境）
app.use(cors())

// 方式2：精确配置（生产环境）
app.use(cors({
  origin: 'http://localhost:5173',  // 只允许前端地址
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

// 方式3：手动设置响应头
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE')
  if (req.method === 'OPTIONS') {
    // 处理预检请求
    return res.status(204).end()
  }
  next()
})`

const errorCode = `// 统一错误处理
// 1. 路由中 try/catch
app.get('/api/blogs/:id', async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ 
        success: false, 
        error: '博客不存在' 
      })
    }
    res.json({ success: true, data: blog })
  } catch (err) {
    next(err)  // 传给错误中间件
  }
})

// 2. 全局错误中间件（放在最后）
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    success: false,
    error: err.message || '服务器内部错误'
  })
})`

const successResp = `{
  "success": true,
  "data": {
    "id": 1,
    "title": "Vue3 学习笔记",
    "author": "小明",
    "content": "...",
    "createdAt": "2024-01-01"
  }
}`

const errorResp = `{
  "success": false,
  "error": "博客不存在"
}

// HTTP 状态码：
// 200 - 成功
// 201 - 创建成功
// 400 - 请求参数错误
// 404 - 资源不存在
// 500 - 服务器错误`

const apiList = [
  { method: 'GET', path: '/api/blogs', color: '#16a34a' },
  { method: 'POST', path: '/api/blogs', color: '#2563eb', body: { title: '测试博客', author: '测试', content: '测试内容' } },
  { method: 'GET', path: '/api/blogs/1', color: '#16a34a' },
]

const apiResult = ref('')

async function testApi(api) {
  try {
    const options = { method: api.method, headers: { 'Content-Type': 'application/json' } }
    if (api.body) options.body = JSON.stringify(api.body)
    const res = await fetch(api.path, options)
    const json = await res.json()
    apiResult.value = JSON.stringify(json, null, 2)
  } catch (e) {
    apiResult.value = `错误: ${e.message}\n\n请确保后端服务运行在 3001 端口\n运行命令: cd backend && npm start`
  }
}
</script>
