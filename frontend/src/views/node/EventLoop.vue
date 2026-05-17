<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- 基础概念 -->
    <div v-if="activeTab==='basic'" class="lesson-card">
      <div class="lesson-title">Node.js 是单线程还是多线程？</div>
      <div class="lesson-desc">
        <strong>JS 执行是单线程</strong>（一次只执行一段代码），但 Node.js 底层（libuv）是多线程的，用于处理 I/O 操作。<br>
        事件循环（Event Loop）让单线程 JS 能处理大量并发请求。
      </div>
      <div class="lesson-qa">❓ 面试题：Node.js 是单线程的，为什么能处理高并发？<br>
        答：Node.js 的 JS 执行是单线程，但 I/O 操作（文件读写、网络请求）交给底层多线程处理。通过事件循环，当 I/O 完成时回调被放入队列，JS 线程再执行回调。这是"非阻塞 I/O"模型。</div>

      <pre class="code-block" style="margin-top:12px;">{{ basicCode }}</pre>
    </div>

    <!-- 事件循环阶段 -->
    <div v-if="activeTab==='phases'" class="lesson-card">
      <div class="lesson-title">事件循环的 6 个阶段</div>
      <div class="lesson-desc">
        Node.js 事件循环比浏览器多了 <code>setImmediate</code> 阶段，执行顺序有所不同。
      </div>

      <div style="margin:16px 0;">
        <div v-for="(phase, i) in phases" :key="i"
          style="display:flex;align-items:flex-start;gap:12px;margin-bottom:12px;">
          <div :style="`background:${phase.color};color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;`">
            {{ i + 1 }}
          </div>
          <div>
            <p style="font-weight:600;font-size:14px;color:#1f2937;">{{ phase.name }}</p>
            <p style="font-size:13px;color:#6b7280;">{{ phase.desc }}</p>
          </div>
        </div>
      </div>

      <div class="lesson-qa">❓ 面试题：setTimeout(fn, 0) 和 setImmediate 哪个先执行？<br>
        答：在主模块中不确定（取决于系统）；在 I/O 回调中，setImmediate 先执行（check 阶段在 timers 阶段之前）。</div>
    </div>

    <!-- 宏任务/微任务 -->
    <div v-if="activeTab==='tasks'" class="lesson-card">
      <div class="lesson-title">宏任务 vs 微任务</div>
      <div class="lesson-desc">
        每次事件循环迭代：先执行所有<strong>微任务</strong>（Promise.then、queueMicrotask），再执行下一个<strong>宏任务</strong>。
      </div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE — 猜输出顺序</div>
          <textarea class="code-edit" v-model="taskCode" rows="16"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW — 点击运行查看顺序</div>
          <div class="preview-box">
            <button class="btn btn-primary btn-sm" @click="runDemo" style="margin-bottom:10px;">▶ 运行演示</button>
            <div v-for="(log, i) in demoLogs" :key="i"
              :style="`padding:3px 8px;margin-bottom:3px;border-radius:4px;font-size:13px;font-family:monospace;background:${log.color}15;color:${log.color};`">
              {{ log.order }}. {{ log.msg }}
            </div>
            <p v-if="demoLogs.length===0" style="font-size:13px;color:#9ca3af;">点击运行查看执行顺序...</p>
          </div>
        </div>
      </div>

      <div style="overflow-x:auto;margin-top:16px;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f3f4f6;">
              <th style="padding:8px;text-align:left;border:1px solid #e5e7eb;">类型</th>
              <th style="padding:8px;text-align:left;border:1px solid #e5e7eb;">包含</th>
              <th style="padding:8px;text-align:left;border:1px solid #e5e7eb;">执行时机</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding:8px;border:1px solid #e5e7eb;color:#dc2626;font-weight:600;">微任务</td>
              <td style="padding:8px;border:1px solid #e5e7eb;font-family:monospace;">Promise.then, queueMicrotask, process.nextTick*</td>
              <td style="padding:8px;border:1px solid #e5e7eb;">每个宏任务执行完后，立即清空</td>
            </tr>
            <tr>
              <td style="padding:8px;border:1px solid #e5e7eb;color:#2563eb;font-weight:600;">宏任务</td>
              <td style="padding:8px;border:1px solid #e5e7eb;font-family:monospace;">setTimeout, setInterval, setImmediate, I/O</td>
              <td style="padding:8px;border:1px solid #e5e7eb;">事件循环各阶段</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'basic', label: '基础概念' },
  { id: 'phases', label: '事件循环阶段' },
  { id: 'tasks', label: '宏任务/微任务' },
]
const activeTab = ref('basic')

const basicCode = `// Node.js 单线程 + 非阻塞 I/O 示例
const fs = require('fs')

console.log('1. 开始')  // 同步，立即执行

// 异步 I/O - 不阻塞主线程
fs.readFile('file.txt', (err, data) => {
  console.log('3. 文件读取完成')  // I/O 完成后执行
})

console.log('2. 继续执行')  // 同步，不等待 I/O

// 输出顺序：1 → 2 → 3
// 如果是同步读取（readFileSync），会阻塞在第2步
// 这就是"非阻塞 I/O"的意义`

const phases = [
  { name: 'timers', desc: '执行 setTimeout / setInterval 回调', color: '#6366f1' },
  { name: 'pending callbacks', desc: '执行上一轮延迟的 I/O 回调', color: '#8b5cf6' },
  { name: 'idle, prepare', desc: '内部使用', color: '#a78bfa' },
  { name: 'poll（轮询）', desc: '获取新的 I/O 事件，执行 I/O 回调（核心阶段）', color: '#0891b2' },
  { name: 'check', desc: '执行 setImmediate 回调（Node.js 独有）', color: '#059669' },
  { name: 'close callbacks', desc: '执行关闭事件回调（如 socket.on("close")）', color: '#d97706' },
]

const taskCode = ref(`console.log('1. 同步代码')

setTimeout(() => console.log('5. setTimeout（宏任务）'), 0)

Promise.resolve()
  .then(() => console.log('3. Promise.then（微任务）'))
  .then(() => console.log('4. Promise.then 链（微任务）'))

process.nextTick(() => console.log('2. nextTick（优先级最高的微任务）'))

console.log('1.5 同步代码结束')

// 输出顺序：
// 1 → 1.5 → 2(nextTick) → 3(Promise) → 4(Promise) → 5(setTimeout)`)

const demoLogs = ref([])

function runDemo() {
  demoLogs.value = []
  let order = 0
  const log = (msg, color) => {
    demoLogs.value.push({ order: ++order, msg, color })
  }

  // 模拟事件循环执行顺序
  log('同步代码执行', '#374151')

  // 模拟 Promise 微任务
  Promise.resolve()
    .then(() => log('Promise.then（微任务 1）', '#dc2626'))
    .then(() => log('Promise.then 链（微任务 2）', '#dc2626'))

  // 模拟 setTimeout 宏任务
  setTimeout(() => log('setTimeout 0ms（宏任务）', '#2563eb'), 0)
  setTimeout(() => log('setTimeout 100ms（宏任务）', '#7c3aed'), 100)

  log('同步代码结束', '#374151')
}
</script>
