<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- 中间件原理 -->
    <div v-if="activeTab==='concept'" class="lesson-card">
      <div class="lesson-title">Express 中间件原理</div>
      <div class="lesson-desc">
        中间件是 <code>(req, res, next) => void</code> 函数。调用 <code>next()</code> 传递给下一个中间件，形成"管道"。<br>
        不调用 <code>next()</code> 则请求在此终止。
      </div>
      <div class="lesson-qa">❓ 面试题：Express 中间件的执行顺序？<br>
        答：按 app.use() 的注册顺序执行。每个中间件调用 next() 才会继续，否则请求停止。错误处理中间件有 4 个参数 (err, req, res, next)。</div>

      <pre class="code-block" style="margin-top:12px;">{{ conceptCode }}</pre>
    </div>

    <!-- 中间件类型 -->
    <div v-if="activeTab==='types'" class="lesson-card">
      <div class="lesson-title">中间件类型</div>

      <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px;">
        <div v-for="type in middlewareTypes" :key="type.name"
          style="border:1px solid #e5e7eb;border-radius:8px;padding:14px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
            <span style="font-size:18px;">{{ type.icon }}</span>
            <strong style="font-size:14px;color:#1f2937;">{{ type.name }}</strong>
          </div>
          <p style="font-size:13px;color:#6b7280;margin-bottom:8px;">{{ type.desc }}</p>
          <pre class="code-block" style="font-size:12px;">{{ type.code }}</pre>
        </div>
      </div>
    </div>

    <!-- 洋葱模型 -->
    <div v-if="activeTab==='onion'" class="lesson-card">
      <div class="lesson-title">洋葱模型（Koa 风格）</div>
      <div class="lesson-desc">
        Koa 使用 async/await 中间件，形成"洋葱模型"：请求进入时从外到内，响应时从内到外。
      </div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="onionCode" rows="18"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW — 模拟洋葱执行</div>
          <div class="preview-box">
            <button class="btn btn-primary btn-sm" @click="runOnion" style="margin-bottom:10px;">▶ 模拟请求</button>
            <div v-for="(log, i) in onionLogs" :key="i"
              :style="`padding:3px 8px;margin-bottom:3px;border-radius:4px;font-size:13px;font-family:monospace;background:${log.color}15;color:${log.color};margin-left:${log.indent*16}px;`">
              {{ log.msg }}
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'concept', label: '中间件原理' },
  { id: 'types', label: '中间件类型' },
  { id: 'onion', label: '洋葱模型' },
]
const activeTab = ref('concept')

const conceptCode = `// Express 中间件 = (req, res, next) => void
const express = require('express')
const app = express()

// 中间件1：日志
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`)
  next()  // ⚠️ 必须调用 next()，否则请求卡住
})

// 中间件2：认证
app.use((req, res, next) => {
  if (!req.headers.token) {
    return res.status(401).json({ error: '未授权' })
    // 不调用 next()，请求在此终止
  }
  next()
})

// 路由处理（也是中间件）
app.get('/api/data', (req, res) => {
  res.json({ data: 'hello' })
})

// 错误处理中间件（4个参数）
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message })
})`

const middlewareTypes = [
  {
    icon: '🌍',
    name: '应用级中间件',
    desc: 'app.use() 注册，对所有请求生效',
    code: `app.use(express.json())      // 解析 JSON body
app.use(cors())              // 处理跨域
app.use('/api', authMiddleware)  // 只对 /api 路径生效`
  },
  {
    icon: '🛣️',
    name: '路由级中间件',
    desc: 'Router 上注册，只对特定路由生效',
    code: `const router = express.Router()
router.use((req, res, next) => {
  console.log('路由中间件')
  next()
})
app.use('/api', router)`
  },
  {
    icon: '❌',
    name: '错误处理中间件',
    desc: '4个参数 (err, req, res, next)，必须放在最后',
    code: `app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ 
    error: err.message 
  })
})`
  },
  {
    icon: '📦',
    name: '内置中间件',
    desc: 'Express 自带的常用中间件',
    code: `app.use(express.json())           // 解析 JSON
app.use(express.urlencoded())     // 解析表单
app.use(express.static('public')) // 静态文件`
  },
]

const onionCode = ref(`// Koa 洋葱模型
const Koa = require('koa')
const app = new Koa()

// 中间件1（最外层）
app.use(async (ctx, next) => {
  console.log('1 进入')
  await next()          // 等待内层执行完
  console.log('1 退出') // 内层执行完后继续
})

// 中间件2
app.use(async (ctx, next) => {
  console.log('2 进入')
  await next()
  console.log('2 退出')
})

// 中间件3（最内层）
app.use(async (ctx) => {
  console.log('3 处理请求')
  ctx.body = 'Hello'
})

// 输出：1进入 → 2进入 → 3处理 → 2退出 → 1退出`)

const onionLogs = ref([])

async function runOnion() {
  onionLogs.value = []
  const logs = onionLogs.value

  const delay = (ms) => new Promise(r => setTimeout(r, ms))

  logs.push({ msg: '→ 请求进入', color: '#374151', indent: 0 })
  await delay(200)
  logs.push({ msg: '→ 中间件1 进入（日志）', color: '#6366f1', indent: 0 })
  await delay(200)
  logs.push({ msg: '  → 中间件2 进入（认证）', color: '#0891b2', indent: 1 })
  await delay(200)
  logs.push({ msg: '    → 中间件3 处理请求', color: '#059669', indent: 2 })
  await delay(200)
  logs.push({ msg: '  ← 中间件2 退出', color: '#0891b2', indent: 1 })
  await delay(200)
  logs.push({ msg: '← 中间件1 退出（记录耗时）', color: '#6366f1', indent: 0 })
  await delay(200)
  logs.push({ msg: '← 响应返回', color: '#374151', indent: 0 })
}
</script>
