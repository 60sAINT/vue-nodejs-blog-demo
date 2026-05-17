<template>
  <div>
    <h1 style="font-size:22px;font-weight:700;color:#1f2937;margin-bottom:20px;">🟢 Vue3 教程</h1>
    <div class="sidebar-layout">
      <!-- 侧边栏导航 -->
      <div class="sidebar">
        <div class="card" style="padding:12px;">
          <RouterLink
            v-for="item in menu" :key="item.path"
            :to="`/vue-tutorial/${item.path}`"
            class="sidebar-item"
            active-class="active"
          >
            {{ item.label }}
          </RouterLink>
        </div>
      </div>
      <!-- 内容区 -->
      <div class="content-area">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup>
const menu = [
  { path: 'reactivity', label: '⚡ 响应式原理' },
  { path: 'lifecycle', label: '🔄 生命周期' },
  { path: 'template', label: '📄 模板语法' },
  { path: 'components', label: '🧩 组件通信' },
  { path: 'pinia', label: '🍍 Pinia 状态管理' },
]
</script>
