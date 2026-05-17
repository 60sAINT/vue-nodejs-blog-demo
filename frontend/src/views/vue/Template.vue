<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- v-if / v-show -->
    <div v-if="activeTab==='vif'" class="lesson-card">
      <div class="lesson-title">v-if / v-show — 条件渲染</div>
      <div class="lesson-desc">
        <code>v-if</code>：条件为 false 时 DOM 不存在（销毁/重建）<br>
        <code>v-show</code>：条件为 false 时 <code>display:none</code>（DOM 保留）
      </div>
      <div class="lesson-compare">✅ 对比 React：{condition && &lt;Comp/&gt;} 类似 v-if；v-show 无直接对应</div>
      <div class="lesson-qa">❓ 面试题：v-if 和 v-show 的区别？<br>答：v-if 有更高的切换开销（销毁/重建），v-show 有更高的初始渲染开销。频繁切换用 v-show，条件很少改变用 v-if。</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="vifCode" rows="10"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <div style="display:flex;gap:8px;margin-bottom:12px;">
              <button class="btn btn-primary btn-sm" @click="vifShow=!vifShow">切换 v-if ({{ vifShow }})</button>
              <button class="btn btn-secondary btn-sm" @click="vshowShow=!vshowShow">切换 v-show ({{ vshowShow }})</button>
            </div>
            <div style="font-size:13px;">
              <p style="margin-bottom:6px;">v-if: <span v-if="vifShow" style="color:#16a34a;font-weight:600;">✅ 显示（DOM 存在）</span><span v-else style="color:#dc2626;">❌ 不显示（DOM 不存在）</span></p>
              <p>v-show: <span v-show="vshowShow" style="color:#16a34a;font-weight:600;">✅ 显示（display:block）</span><span v-show="!vshowShow" style="color:#dc2626;">❌ 隐藏（display:none）</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- v-for -->
    <div v-if="activeTab==='vfor'" class="lesson-card">
      <div class="lesson-title">v-for — 列表渲染</div>
      <div class="lesson-desc">
        遍历数组/对象渲染列表，必须加 <code>:key</code> 帮助 Diff 算法优化。<br>
        对比 React：<code>{list.map(item => &lt;div key={item.id}&gt;...&lt;/div&gt;)}</code>
      </div>
      <div class="lesson-qa">❓ 面试题：为什么 v-for 需要 key？<br>答：key 是 Diff 算法的标识，帮助 Vue 识别哪些节点变化了，避免不必要的 DOM 操作。不加 key 会导致就地复用，可能出现状态错乱。</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="vforCode" rows="10"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <div style="display:flex;gap:6px;margin-bottom:10px;">
              <button class="btn btn-primary btn-sm" @click="addItem">+ 添加</button>
              <button class="btn btn-danger btn-sm" @click="removeItem">- 删除最后</button>
            </div>
            <div v-for="item in forList" :key="item.id"
              style="padding:6px 10px;background:#f3f4f6;border-radius:4px;margin-bottom:4px;font-size:13px;display:flex;justify-content:space-between;">
              <span>{{ item.id }}. {{ item.name }}</span>
              <span style="color:#9ca3af;">key={{ item.id }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- v-model -->
    <div v-if="activeTab==='vmodel'" class="lesson-card">
      <div class="lesson-title">v-model — 双向绑定</div>
      <div class="lesson-desc">
        <code>v-model</code> 是 <code>:value + @input</code> 的语法糖，实现双向数据绑定。<br>
        对比 React：React 是单向数据流，需要 <code>value + onChange</code> 手动实现。
      </div>
      <div class="lesson-compare">✅ Vue v-model 更简洁；React 需要 value={x} onChange={e => setX(e.target.value)}</div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="vmodelCode" rows="10"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <input v-model="modelText" class="input" placeholder="输入内容..." style="margin-bottom:8px;" />
            <select v-model="modelSelect" class="input" style="margin-bottom:8px;">
              <option value="">选择框架</option>
              <option value="vue">Vue</option>
              <option value="react">React</option>
              <option value="angular">Angular</option>
            </select>
            <label style="display:flex;align-items:center;gap:6px;font-size:14px;cursor:pointer;">
              <input type="checkbox" v-model="modelCheck" />
              复选框
            </label>
            <div style="margin-top:10px;padding:8px;background:#f3f4f6;border-radius:4px;font-size:13px;">
              文本: <strong>{{ modelText }}</strong><br>
              选择: <strong>{{ modelSelect }}</strong><br>
              复选: <strong>{{ modelCheck }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 事件修饰符 -->
    <div v-if="activeTab==='events'" class="lesson-card">
      <div class="lesson-title">事件处理 & 修饰符</div>
      <div class="lesson-desc">
        Vue 提供事件修饰符简化常见操作，如 <code>.prevent</code>、<code>.stop</code>、<code>.once</code>。
      </div>

      <div class="editor-area">
        <div>
          <div class="editor-label">CODE</div>
          <textarea class="code-edit" v-model="eventsCode" rows="12"></textarea>
        </div>
        <div>
          <div class="editor-label">PREVIEW</div>
          <div class="preview-box">
            <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
              <button class="btn btn-primary btn-sm" @click.once="onceCount++" style="width:fit-content;">
                .once 只触发一次（已点 {{ onceCount }} 次，但只计1次）
              </button>
              <div @click="outerClick" style="padding:10px;background:#fef3c7;border-radius:4px;cursor:pointer;">
                外层 div（点击会触发）
                <button @click.stop="innerClick" class="btn btn-secondary btn-sm" style="margin-left:8px;">
                  .stop 阻止冒泡
                </button>
              </div>
              <p style="color:#6b7280;">日志：{{ eventLog }}</p>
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
  { id: 'vif', label: 'v-if / v-show' },
  { id: 'vfor', label: 'v-for' },
  { id: 'vmodel', label: 'v-model' },
  { id: 'events', label: '事件修饰符' },
]
const activeTab = ref('vif')

// v-if / v-show
const vifShow = ref(true)
const vshowShow = ref(true)
const vifCode = ref(`<!-- v-if: DOM 不存在 -->
<div v-if="show">显示</div>
<div v-else>隐藏</div>

<!-- v-show: display:none -->
<div v-show="show">显示</div>

<!-- 对比 React: -->
<!-- {show && <div>显示</div>} -->`)

// v-for
let idCounter = 4
const forList = ref([
  { id: 1, name: 'Vue3' },
  { id: 2, name: 'React' },
  { id: 3, name: 'Vite' },
])
function addItem() {
  forList.value.push({ id: idCounter++, name: `框架${idCounter - 1}` })
}
function removeItem() {
  forList.value.pop()
}
const vforCode = ref(`<!-- v-for 必须加 :key -->
<div v-for="item in list" :key="item.id">
  {{ item.name }}
</div>

<!-- 对比 React: -->
<!-- {list.map(item => (
  <div key={item.id}>{item.name}</div>
))} -->`)

// v-model
const modelText = ref('')
const modelSelect = ref('')
const modelCheck = ref(false)
const vmodelCode = ref(`<!-- v-model 双向绑定 -->
<input v-model="text" />

<!-- 等价于: -->
<input :value="text" @input="text = $event.target.value" />

<!-- 对比 React (单向): -->
<!-- <input value={text} onChange={e => setText(e.target.value)} /> -->`)

// 事件修饰符
const onceCount = ref(0)
const eventLog = ref('等待点击...')
function outerClick() { eventLog.value = '外层被点击' }
function innerClick() { eventLog.value = '内层被点击（冒泡已阻止）' }
const eventsCode = ref(`<!-- .prevent 阻止默认行为 -->
<form @submit.prevent="handleSubmit">

<!-- .stop 阻止冒泡 -->
<button @click.stop="handleClick">

<!-- .once 只触发一次 -->
<button @click.once="handleOnce">

<!-- .enter 键盘修饰符 -->
<input @keyup.enter="search">`)
</script>
