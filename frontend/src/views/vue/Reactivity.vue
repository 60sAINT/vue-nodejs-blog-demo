<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <!-- Tab 切换 -->
    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active: activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- ref() -->
    <div v-if="activeTab==='ref'" class="lesson-card">
      <div class="lesson-title">ref() — 响应式基本值</div>
      <div class="lesson-desc">
        Vue3 用 <code>Proxy</code> 实现响应式，<code>ref()</code> 包装基本类型。<br>
        对比 React：<code>const [count, setCount] = useState(0)</code>
      </div>
      <div class="lesson-compare">✅ React 对比：useState 需要 setter 函数；Vue ref 直接 .value = 新值，更直观</div>
      <div class="lesson-qa">❓ 面试题：Vue3 为什么用 Proxy 替代 Object.defineProperty？<br>
        答：Proxy 可以拦截整个对象（包括新增属性、数组索引、Map/Set），而 defineProperty 只能拦截已有属性。</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE（可编辑）</div>
          <textarea class="code-edit" v-model="refCode" rows="10"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <p style="margin-bottom:8px;">count = <strong style="color:#6366f1;font-size:20px;">{{ count }}</strong></p>
            <button class="btn btn-primary btn-sm" @click="count++">+1</button>
            <button class="btn btn-secondary btn-sm" style="margin-left:6px;" @click="count--">-1</button>
            <button class="btn btn-secondary btn-sm" style="margin-left:6px;" @click="count=0">重置</button>
          </div>
        </div>
      </div>
    </div>

    <!-- reactive() -->
    <div v-if="activeTab==='reactive'" class="lesson-card">
      <div class="lesson-title">reactive() — 响应式对象</div>
      <div class="lesson-desc">
        <code>reactive()</code> 用于对象/数组，返回 Proxy 代理，无需 .value。<br>
        对比 React：<code>const [form, setForm] = useState({})</code>，Vue 直接修改属性即可触发更新。
      </div>
      <div class="lesson-compare">✅ React 需要 setForm({...form, name: 'x'})；Vue 直接 form.name = 'x'</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE（可编辑）</div>
          <textarea class="code-edit" v-model="reactiveCode" rows="10"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <div style="margin-bottom:8px;">
              <input v-model="form.name" class="input" placeholder="姓名" style="margin-bottom:6px;" />
              <input v-model="form.age" class="input" placeholder="年龄" type="number" />
            </div>
            <p style="font-size:14px;color:#6366f1;">{{ form.name }} {{ form.age ? `(${form.age}岁)` : '' }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- computed -->
    <div v-if="activeTab==='computed'" class="lesson-card">
      <div class="lesson-title">computed() — 计算属性</div>
      <div class="lesson-desc">
        <code>computed()</code> 基于响应式数据派生值，有缓存（依赖不变不重算）。<br>
        对比 React：<code>useMemo(() => value, [deps])</code>
      </div>
      <div class="lesson-compare">✅ React useMemo 需要手动声明依赖；Vue computed 自动追踪依赖</div>
      <div class="lesson-qa">❓ 面试题：computed 和 methods 的区别？<br>答：computed 有缓存，依赖不变不重新计算；methods 每次调用都执行。</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE（可编辑）</div>
          <textarea class="code-edit" v-model="computedCode" rows="10"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <input v-model="searchText" class="input" placeholder="搜索..." style="margin-bottom:10px;" />
            <div v-for="item in filteredList" :key="item" style="padding:4px 0;font-size:14px;color:#374151;">
              {{ item }}
            </div>
            <p v-if="filteredList.length===0" style="color:#9ca3af;font-size:13px;">无结果</p>
          </div>
        </div>
      </div>
    </div>

    <!-- watch -->
    <div v-if="activeTab==='watch'" class="lesson-card">
      <div class="lesson-title">watch() — 侦听器</div>
      <div class="lesson-desc">
        <code>watch()</code> 监听响应式数据变化，执行副作用。<br>
        对比 React：<code>useEffect(() => { ... }, [dep])</code>
      </div>
      <div class="lesson-compare">✅ React useEffect 依赖数组手动管理；Vue watch 精确监听指定数据</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE（可编辑）</div>
          <textarea class="code-edit" v-model="watchCode" rows="10"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <input v-model="watchInput" class="input" placeholder="输入内容..." style="margin-bottom:10px;" />
            <div style="font-size:13px;color:#6b7280;">
              <p v-for="(log, i) in watchLogs" :key="i" style="padding:2px 0;">{{ log }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'

const tabs = [
  { id: 'ref', label: 'ref()' },
  { id: 'reactive', label: 'reactive()' },
  { id: 'computed', label: 'computed()' },
  { id: 'watch', label: 'watch()' },
]
const activeTab = ref('ref')

// ref demo
const count = ref(0)
const refCode = ref(`// ref() 包装基本类型
const count = ref(0)

// 模板中自动解包，无需 .value
// <p>{{ count }}</p>
// <button @click="count++">+1</button>

// JS 中需要 .value
console.log(count.value) // 0
count.value++            // 触发更新`)

// reactive demo
const form = reactive({ name: '', age: '' })
const reactiveCode = ref(`// reactive() 包装对象
const form = reactive({ name: '', age: '' })

// 直接修改属性，自动触发更新
// 对比 React: setForm({...form, name: 'x'})
form.name = 'x'  // ✅ Vue 直接赋值`)

// computed demo
const searchText = ref('')
const list = ['Vue3', 'React', 'Angular', 'Svelte', 'Vite', 'Pinia']
const filteredList = computed(() =>
  list.filter(item => item.toLowerCase().includes(searchText.value.toLowerCase()))
)
const computedCode = ref(`// computed 自动追踪依赖，有缓存
const searchText = ref('')
const list = ['Vue3', 'React', 'Angular']

const filteredList = computed(() =>
  list.filter(item =>
    item.toLowerCase().includes(searchText.value.toLowerCase())
  )
)
// 对比 React: useMemo(() => ..., [searchText])`)

// watch demo
const watchInput = ref('')
const watchLogs = ref([])
watch(watchInput, (newVal, oldVal) => {
  watchLogs.value.unshift(`"${oldVal}" → "${newVal}"`)
  if (watchLogs.value.length > 5) watchLogs.value.pop()
})
const watchCode = ref(`// watch 监听响应式数据变化
const input = ref('')
const logs = ref([])

watch(input, (newVal, oldVal) => {
  logs.value.push(\`\${oldVal} → \${newVal}\`)
})
// 对比 React: useEffect(() => {...}, [input])`)
</script>
