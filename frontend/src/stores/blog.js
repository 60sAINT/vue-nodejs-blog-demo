// Pinia Store - 类比 React 的 Zustand
// 优势：比 Vuex 更简洁，无需 mutations，完整 TS 支持
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBlogStore = defineStore('blog', () => {
  // state - 类比 useState
  const blogs = ref([])
  const loading = ref(false)

  // actions - 直接定义函数，无需 mutations
  async function fetchBlogs() {
    loading.value = true
    try {
      const res = await fetch('/api/blogs')
      const json = await res.json()
      blogs.value = json.data
    } finally {
      loading.value = false
    }
  }

  async function createBlog(data) {
    const res = await fetch('/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    const json = await res.json()
    if (json.success) blogs.value.push(json.data)
    return json
  }

  async function updateBlog(id, data) {
    const res = await fetch(`/api/blogs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    const json = await res.json()
    if (json.success) {
      const i = blogs.value.findIndex(b => b.id === id)
      if (i !== -1) blogs.value[i] = json.data
    }
    return json
  }

  async function deleteBlog(id) {
    const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' })
    const json = await res.json()
    if (json.success) blogs.value = blogs.value.filter(b => b.id !== id)
    return json
  }

  return { blogs, loading, fetchBlogs, createBlog, updateBlog, deleteBlog }
})
