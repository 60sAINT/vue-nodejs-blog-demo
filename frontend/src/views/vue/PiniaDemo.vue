<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- 基础用法 -->
    <div v-if="activeTab==='basic'" class="lesson-card">
      <div class="lesson-title">🍍 Pinia 基础 — defineStore</div>
      <div class="lesson-desc">
        Pinia 是 Vue3 官方推荐的状态管理库，类比 React 的 Zustand。<br>
        <strong>为什么不用 Vuex？</strong> Pinia 更简洁（无 mutations）、完整 TS 支持、支持 Composition API 风格。
      </div>
      <div class="lesson-compare">✅ Vuex 需要 state/mutations/actions/getters 四层；Pinia 只需 state + actions</div>
      <div class="lesson-qa">❓ 面试题：Pinia 和 Vuex 的区别？<br>答：① Pinia 无 mutations，直接修改 state ② 支持多个 store，无需嵌套模块 ③ 完整 TypeScript 支持 ④ 体积更小（1KB）</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="basicCode" rows="16"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW — 计数器 Store</div>
          <div class="preview-box">
            <p style="font-size:13px;color:#6b7280;margin-bottom:8px;">count = <strong style="font-size:24px;color:#6366f1;">{{ counterStore.count }}</strong></p>
            <p style="font-size:13px;color:#6b7280;margin-bottom:12px;">double = <strong style="color:#f59e0b;">{{ counterStore.double }}</strong>（computed）</p>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-primary btn-sm" @click="counterStore.increment()">+1</button>
              <button class="btn btn-secondary btn-sm" @click="counterStore.decrement()">-1</button>
              <button class="btn btn-secondary btn-sm" @click="counterStore.reset()">重置</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 跨组件共享 -->
    <div v-if="activeTab==='share'" class="lesson-card">
      <div class="lesson-title">跨组件共享状态</div>
      <div class="lesson-desc">
        Pinia store 是全局单例，任何组件都可以访问同一份状态。<br>
        对比 React：类似 Zustand 的 useStore()，全局共享。
      </div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="shareCode" rows="14"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW — 两个组件共享同一 store</div>
          <div class="preview-box">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <!-- 组件A -->
              <div style="border:2px dashed #6366f1;border-radius:6px;padding:10px;">
                <p style="font-size:11px;color:#9ca3af;margin-bottom:6px;">组件 A</p>
                <p style="font-size:14px;margin-bottom:6px;">count: <strong style="color:#6366f1;">{{ counterStore.count }}</strong></p>
                <button class="btn btn-primary btn-sm" @click="counterStore.increment()">+1</button>
              </div>
              <!-- 组件B -->
              <div style="border:2px dashed #f59e0b;border-radius:6px;padding:10px;">
                <p style="font-size:11px;color:#9ca3af;margin-bottom:6px;">组件 B（同一 store）</p>
                <p style="font-size:14px;margin-bottom:6px;">count: <strong style="color:#f59e0b;">{{ counterStore.count }}</strong></p>
                <button class="btn btn-secondary btn-sm" @click="counterStore.decrement()">-1</button>
              </div>
            </div>
            <p style="font-size:12px;color:#9ca3af;margin-top:8px;">👆 两个组件共享同一个 count，互相影响</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 对比 Vuex -->
    <div v-if="activeTab==='compare'" class="lesson-card">
      <div class="lesson-title">Pinia vs Vuex vs Zustand 对比</div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px;">
        <div>
          <div class="editor-label" style="margin-bottom:6px;">❌ Vuex（繁琐）</div>
          <pre class="code-block" style="font-size:11px;">{{ vuexCode }}</pre>
        </div>
        <div>
          <div class="editor-label" style="margin-bottom:6px;">✅ Pinia（简洁）</div>
          <pre class="code-block" style="font-size:11px;">{{ piniaCode }}</pre>
        </div>
      </div>

      <div style="margin-top:16px;">
        <div class="editor-label" style="margin-bottom:6px;">React Zustand（对比参考）</div>
        <pre class="code-block" style="font-size:11px;">{{ zustandCode }}</pre>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 在组件内定义演示用 store（实际项目放 stores/ 目录）
const useCounterStore = defineStore('counter-demo', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)
  function increment() { count.value++ }
  function decrement() { count.value-- }
  function reset() { count.value = 0 }
  return { count, double, increment, decrement, reset }
})

const counterStore = useCounterStore()

const tabs = [
  { id: 'basic', label: '基础用法' },
  { id: 'share', label: '跨组件共享' },
  { id: 'compare', label: 'vs Vuex vs Zustand' },
]
const activeTab = ref('basic')

const basicCode = ref(`// stores/counter.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  // state - 类比 useState
  const count = ref(0)
  
  // getters - 类比 useMemo / computed
  const double = computed(() => count.value * 2)
  
  // actions - 直接修改，无需 mutations！
  function increment() { count.value++ }
  function reset() { count.value = 0 }
  
  return { count, double, increment, reset }
})

// 组件中使用
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()
store.increment()  // 调用 action`)

const shareCode = ref(`// 任意组件都可以使用同一个 store
// 组件 A
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()
store.increment()  // 修改全局状态

// 组件 B（自动同步）
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()
// store.count 自动更新！

// 对比 React Zustand:
// const count = useStore(state => state.count)`)

const vuexCode = `// Vuex（繁琐）
const store = createStore({
  state: { count: 0 },
  mutations: {
    // 必须通过 mutation 修改
    INCREMENT(state) { state.count++ }
  },
  actions: {
    increment({ commit }) {
      commit('INCREMENT')  // 两层调用
    }
  },
  getters: {
    double: state => state.count * 2
  }
})`

const piniaCode = `// Pinia（简洁）
const useStore = defineStore('x', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)
  
  // 直接修改，无需 mutations
  function increment() { count.value++ }
  
  return { count, double, increment }
})`

const zustandCode = `// React Zustand（对比）
const useStore = create((set) => ({
  count: 0,
  double: 0,
  increment: () => set(state => ({
    count: state.count + 1,
    double: (state.count + 1) * 2
  }))
}))`
</script>
