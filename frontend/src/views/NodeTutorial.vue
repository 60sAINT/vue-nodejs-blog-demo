<template>
  <div>
    <h1 style="font-size:22px;font-weight:700;color:#1f2937;margin-bottom:20px;">🟡 Node.js 教程</h1>
    <div class="sidebar-layout">
      <div class="sidebar">
        <div class="card" style="padding:12px;">
          <RouterLink
            v-for="item in menu" :key="item.path"
            :to="`/node-tutorial/${item.path}`"
            class="sidebar-item"
            active-class="active"
          >
            {{ item.label }}
          </RouterLink>
        </div>
      </div>
      <div class="content-area">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup>
const menu = [
  { path: 'modules', label: '📦 模块系统' },
  { path: 'eventloop', label: '🔄 事件循环' },
  { path: 'middleware', label: '🔗 Express 中间件' },
  { path: 'restapi', label: '🌐 RESTful API' },
]
</script>
