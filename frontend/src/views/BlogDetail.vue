<template>
  <div>
    <RouterLink to="/" style="font-size:14px;color:#6366f1;display:inline-flex;align-items:center;gap:4px;margin-bottom:20px;">
      ← 返回列表
    </RouterLink>

    <div v-if="loading" style="text-align:center;padding:60px;color:#9ca3af;">加载中...</div>

    <div v-else-if="blog" class="card">
      <h1 style="font-size:24px;font-weight:700;color:#1f2937;margin-bottom:8px;">{{ blog.title }}</h1>
      <p style="font-size:13px;color:#9ca3af;margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid #f3f4f6;">
        ✍️ {{ blog.author }} · 📅 {{ blog.createdAt }}
      </p>
      <p style="font-size:15px;line-height:1.8;color:#374151;white-space:pre-wrap;">{{ blog.content }}</p>
    </div>

    <div v-else class="card" style="text-align:center;padding:60px;color:#9ca3af;">
      博客不存在 😢
    </div>
  </div>
</template>

<script setup>
// useRoute - 类比 React Router 的 useParams
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const blog = ref(null)
const loading = ref(true)

// onMounted 发请求，依赖路由参数
onMounted(async () => {
  try {
    const res = await fetch(`/api/blogs/${route.params.id}`)
    const json = await res.json()
    blog.value = json.success ? json.data : null
  } finally {
    loading.value = false
  }
})
</script>
