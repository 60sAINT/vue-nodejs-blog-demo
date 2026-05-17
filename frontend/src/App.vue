<template>
  <div class="min-h-screen">
    <!-- 顶部导航 -->
    <nav style="background:white;border-bottom:1px solid #e5e7eb;position:sticky;top:0;z-index:100;">
      <div style="max-width:960px;margin:0 auto;padding:0 16px;height:52px;display:flex;align-items:center;gap:8px;">
        <RouterLink to="/" style="font-weight:700;font-size:16px;color:#6366f1;margin-right:12px;">📝 Vue学习博客</RouterLink>
        <RouterLink to="/" class="nav-link" active-class="nav-active" exact>博客列表</RouterLink>
        <RouterLink to="/vue-tutorial" class="nav-link" active-class="nav-active">Vue3 教程</RouterLink>
        <RouterLink to="/node-tutorial" class="nav-link" active-class="nav-active">Node.js 教程</RouterLink>
      </div>
    </nav>

    <!-- 页面内容 -->
    <main style="max-width:960px;margin:0 auto;padding:24px 16px;">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.nav-link { padding: 5px 12px; border-radius: 6px; font-size: 14px; color: #555; transition: all .15s; }
.nav-link:hover { background: #f3f4f6; color: #333; }
.nav-active { background: #eef2ff !important; color: #6366f1 !important; font-weight: 600; }
</style>
