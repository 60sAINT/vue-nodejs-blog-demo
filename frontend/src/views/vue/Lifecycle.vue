<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- onMounted -->
    <div v-if="activeTab==='mounted'" class="lesson-card">
      <div class="lesson-title">onMounted — 挂载完成</div>
      <div class="lesson-desc">
        组件 DOM 渲染完成后执行，适合发请求、操作 DOM。<br>
        对比 React：<code>useEffect(() => {}, [])</code>（空依赖数组）
      </div>
      <div class="lesson-compare">✅ React useEffect(fn, []) 等价于 onMounted；Vue 语义更清晰</div>
      <div class="lesson-qa">❓ 面试题：setup() 和 onMounted 的执行顺序？<br>答：setup() 先执行（同步），onMounted 在 DOM 渲染后执行。</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="mountedCode" rows="12"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW — 生命周期日志</div>
          <div class="preview-box">
            <div v-for="(log, i) in logs" :key="i"
              :style="`padding:4px 8px;margin-bottom:4px;border-radius:4px;font-size:13px;background:${log.color}20;color:${log.color};`">
              {{ log.time }} {{ log.msg }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- onUnmounted -->
    <div v-if="activeTab==='unmounted'" class="lesson-card">
      <div class="lesson-title">onUnmounted — 卸载时清理</div>
      <div class="lesson-desc">
        组件销毁时执行，用于清理定时器、取消订阅等。<br>
        对比 React：<code>useEffect(() => { return () => cleanup() }, [])</code>
      </div>
      <div class="lesson-compare">✅ React 用 return 函数清理；Vue 用 onUnmounted 更直观</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="unmountedCode" rows="12"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW — 定时器演示</div>
          <div class="preview-box">
            <p style="font-size:13px;color:#6b7280;margin-bottom:8px;">切换显示/隐藏子组件，观察定时器是否被清理（看控制台）：</p>
            <button class="btn btn-primary btn-sm" @click="showTimer=!showTimer">
              {{ showTimer ? '隐藏组件（触发 onUnmounted）' : '显示组件' }}
            </button>
            <TimerDemo v-if="showTimer" style="margin-top:10px;" />
          </div>
        </div>
      </div>
    </div>

    <!-- 生命周期对比 -->
    <div v-if="activeTab==='compare'" class="lesson-card">
      <div class="lesson-title">生命周期完整对比</div>
      <div class="lesson-desc">Vue3 Composition API vs React Hooks 生命周期对照表</div>

      <div style="overflow-x:auto;margin-top:12px;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f3f4f6;">
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">Vue3</th>
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">React 等价</th>
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in compareTable" :key="row.vue">
              <td style="padding:10px;border:1px solid #e5e7eb;font-family:monospace;color:#6366f1;">{{ row.vue }}</td>
              <td style="padding:10px;border:1px solid #e5e7eb;font-family:monospace;color:#f59e0b;">{{ row.react }}</td>
              <td style="padding:10px;border:1px solid #e5e7eb;color:#6b7280;">{{ row.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineComponent } from 'vue'

// 子组件：演示 onUnmounted 清理定时器
const TimerDemo = defineComponent({
  template: `<div style="padding:10px;background:#f0fdf4;border-radius:6px;font-size:13px;">
    ⏱️ 定时器运行中：<strong style="color:#16a34a;">{{ tick }}</strong> 秒
    <p style="color:#6b7280;font-size:12px;margin-top:4px;">隐藏此组件时定时器会被清理（查看控制台）</p>
  </div>`,
  setup() {
    const tick = ref(0)
    const timer = setInterval(() => tick.value++, 1000)
    onUnmounted(() => {
      clearInterval(timer)
      console.log('✅ 定时器已清理，防止内存泄漏')
    })
    return { tick }
  }
})

const tabs = [
  { id: 'mounted', label: 'onMounted' },
  { id: 'unmounted', label: 'onUnmounted' },
  { id: 'compare', label: '完整对比表' },
]
const activeTab = ref('mounted')
const showTimer = ref(false)

// 生命周期日志
const logs = ref([])
function addLog(msg, color = '#6366f1') {
  logs.value.push({ msg, color, time: new Date().toLocaleTimeString() })
}

addLog('1️⃣ setup() 执行（同步）', '#8b5cf6')
onMounted(() => {
  addLog('2️⃣ onMounted() 执行（DOM 已渲染）', '#16a34a')
  setTimeout(() => addLog('3️⃣ 异步操作完成（如 fetch）', '#0891b2'), 500)
})

const mountedCode = ref(`import { onMounted } from 'vue'

// setup() 先执行（同步）
console.log('1. setup 执行')

onMounted(() => {
  // DOM 渲染完成后执行
  console.log('2. onMounted 执行')
  
  // 适合：发请求、操作 DOM、初始化第三方库
  fetch('/api/blogs').then(res => res.json()).then(...)
})

// 对比 React:
// useEffect(() => { fetch... }, [])`)

const unmountedCode = ref(`import { ref, onMounted, onUnmounted } from 'vue'

const tick = ref(0)
let timer

onMounted(() => {
  timer = setInterval(() => tick.value++, 1000)
})

// 组件销毁时清理，防止内存泄漏
onUnmounted(() => {
  clearInterval(timer)
  console.log('定时器已清理')
})

// 对比 React:
// useEffect(() => {
//   const t = setInterval(...)
//   return () => clearInterval(t) // cleanup
// }, [])`)

const compareTable = [
  { vue: 'setup()', react: '函数组件体', desc: '组件初始化，同步执行' },
  { vue: 'onMounted()', react: 'useEffect(fn, [])', desc: 'DOM 挂载完成' },
  { vue: 'onUpdated()', react: 'useEffect(fn)', desc: '数据更新后' },
  { vue: 'onUnmounted()', react: 'useEffect(() => () => cleanup, [])', desc: '组件销毁，清理副作用' },
  { vue: 'onBeforeMount()', react: '无直接对应', desc: 'DOM 挂载前' },
  { vue: 'onErrorCaptured()', react: 'ErrorBoundary', desc: '捕获子组件错误' },
]
</script>
