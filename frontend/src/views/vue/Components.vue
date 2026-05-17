<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- Props -->
    <div v-if="activeTab==='props'" class="lesson-card">
      <div class="lesson-title">Props — 父传子</div>
      <div class="lesson-desc">
        父组件通过 <code>:propName="value"</code> 传递数据，子组件用 <code>defineProps()</code> 接收。<br>
        对比 React：完全一样，React 也是 props 传递，只是语法不同。
      </div>
      <div class="lesson-compare">✅ React: &lt;Child name="x" /&gt; → function Child({name}) {}；Vue: :name="x" → defineProps(['name'])</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="propsCode" rows="14"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <div style="margin-bottom:10px;">
              <label style="font-size:13px;color:#6b7280;">父组件修改 props：</label>
              <input v-model="parentName" class="input" style="margin-top:4px;" placeholder="输入名字" />
            </div>
            <!-- 子组件 -->
            <div style="border:2px dashed #6366f1;border-radius:6px;padding:10px;">
              <p style="font-size:11px;color:#9ca3af;margin-bottom:4px;">子组件（接收 props）</p>
              <p style="font-size:14px;">你好，<strong style="color:#6366f1;">{{ parentName || '(空)' }}</strong>！</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Emit -->
    <div v-if="activeTab==='emit'" class="lesson-card">
      <div class="lesson-title">Emit — 子传父</div>
      <div class="lesson-desc">
        子组件通过 <code>emit('eventName', data)</code> 向父组件发送事件。<br>
        对比 React：React 通过传递回调函数实现，Vue 用 emit 事件机制。
      </div>
      <div class="lesson-compare">✅ React: &lt;Child onClick={fn} /&gt; → props.onClick(data)；Vue: @click="fn" → emit('click', data)</div>
      <div class="lesson-qa">❓ 面试题：Vue 组件通信方式有哪些？<br>答：① Props/Emit（父子）② provide/inject（跨层级）③ Pinia（全局状态）④ EventBus（不推荐）</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="emitCode" rows="14"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <p style="font-size:13px;color:#6b7280;margin-bottom:8px;">父组件收到的消息：<strong style="color:#6366f1;">{{ receivedMsg || '(等待子组件发送)' }}</strong></p>
            <!-- 模拟子组件 -->
            <div style="border:2px dashed #f59e0b;border-radius:6px;padding:10px;">
              <p style="font-size:11px;color:#9ca3af;margin-bottom:6px;">子组件（发送 emit）</p>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-primary btn-sm" @click="receivedMsg='来自子组件的问候 👋'">emit('greet')</button>
                <button class="btn btn-secondary btn-sm" @click="receivedMsg='子组件数据: ' + Date.now()">emit('data')</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- provide/inject -->
    <div v-if="activeTab==='provide'" class="lesson-card">
      <div class="lesson-title">provide / inject — 跨层级通信</div>
      <div class="lesson-desc">
        祖先组件 <code>provide(key, value)</code> 提供数据，任意后代 <code>inject(key)</code> 注入。<br>
        对比 React：<code>React.createContext + useContext</code>，概念完全一致。
      </div>
      <div class="lesson-compare">✅ React Context: createContext → Provider → useContext；Vue: provide → inject，更简洁</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="provideCode" rows="14"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <div style="border:2px solid #6366f1;border-radius:6px;padding:10px;margin-bottom:8px;">
              <p style="font-size:11px;color:#9ca3af;">祖先组件 (provide)</p>
              <input v-model="themeColor" class="input" style="margin-top:4px;" placeholder="主题色 (如 #6366f1)" />
            </div>
            <div style="border:2px dashed #e5e7eb;border-radius:6px;padding:10px;margin-bottom:8px;">
              <p style="font-size:11px;color:#9ca3af;">中间层组件（不需要传递）</p>
              <div :style="`border:2px dashed ${themeColor||'#6366f1'};border-radius:6px;padding:10px;margin-top:6px;`">
                <p style="font-size:11px;color:#9ca3af;">深层子组件 (inject)</p>
                <p style="font-size:14px;margin-top:4px;">主题色：<strong :style="`color:${themeColor||'#6366f1'}`">{{ themeColor || '#6366f1' }}</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Composition API vs Options API -->
    <div v-if="activeTab==='api'" class="lesson-card">
      <div class="lesson-title">Composition API vs Options API</div>
      <div class="lesson-desc">
        Vue3 推荐 Composition API（类比 React Hooks），Options API 是 Vue2 风格（类比 Class 组件）。
      </div>
      <div class="lesson-qa">❓ 面试题：为什么 Vue3 推出 Composition API？<br>答：① 逻辑复用更好（自定义 Hook）② 相关逻辑聚合（不像 Options API 分散在 data/methods/computed）③ 更好的 TypeScript 支持</div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px;">
        <div>
          <div class="editor-label" style="margin-bottom:6px;">Options API（Vue2 风格）</div>
          <pre class="code-block" style="font-size:12px;">{{ optionsCode }}</pre>
        </div>
        <div>
          <div class="editor-label" style="margin-bottom:6px;">Composition API（Vue3 推荐）</div>
          <pre class="code-block" style="font-size:12px;">{{ compositionCode }}</pre>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'props', label: 'Props 父传子' },
  { id: 'emit', label: 'Emit 子传父' },
  { id: 'provide', label: 'provide/inject' },
  { id: 'api', label: 'Composition vs Options' },
]
const activeTab = ref('props')

// Props demo
const parentName = ref('Vue学习者')
const propsCode = ref(`<!-- 父组件 -->
<Child :name="parentName" :age="18" />

<!-- 子组件 Child.vue -->
<script setup>
const props = defineProps({
  name: String,
  age: { type: Number, default: 0 }
})
<\/script>
<template>
  <p>{{ props.name }}, {{ props.age }}岁</p>
</template>

// 对比 React:
// function Child({ name, age = 0 }) { ... }`)

// Emit demo
const receivedMsg = ref('')
const emitCode = ref(`<!-- 子组件 -->
<script setup>
const emit = defineEmits(['greet', 'update'])

function sendGreet() {
  emit('greet', '你好！')  // 触发事件
}
<\/script>

<!-- 父组件 -->
<Child @greet="msg => console.log(msg)" />

// 对比 React:
// <Child onGreet={msg => console.log(msg)} />
// // 子组件: props.onGreet('你好！')`)

// provide/inject demo
const themeColor = ref('#6366f1')
const provideCode = ref(`// 祖先组件
import { provide, ref } from 'vue'
const theme = ref('#6366f1')
provide('theme', theme)  // 提供响应式数据

// 深层子组件（跳过中间层）
import { inject } from 'vue'
const theme = inject('theme')  // 注入

// 对比 React:
// const ThemeCtx = createContext('#6366f1')
// <ThemeCtx.Provider value={theme}>
// const theme = useContext(ThemeCtx)`)

// Options vs Composition
const optionsCode = `export default {
  data() {
    return { count: 0 }
  },
  computed: {
    double() { return this.count * 2 }
  },
  methods: {
    increment() { this.count++ }
  },
  mounted() {
    console.log('mounted')
  }
}`

const compositionCode = `<script setup>
import { ref, computed, onMounted } from 'vue'

// 逻辑聚合在一起
const count = ref(0)
const double = computed(() => count.value * 2)
function increment() { count.value++ }

onMounted(() => {
  console.log('mounted')
})
<\/script>`
</script>
