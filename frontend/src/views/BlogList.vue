<template>
  <div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <h1 style="font-size:22px;font-weight:700;color:#1f2937;">📝 博客列表</h1>
      <button class="btn btn-primary" @click="showForm = !showForm">
        {{ showForm ? '✕ 取消' : '+ 新建博客' }}
      </button>
    </div>

    <!-- 新建/编辑表单 -->
    <div v-if="showForm" class="card" style="margin-bottom:20px;">
      <h2 style="font-size:16px;font-weight:600;margin-bottom:14px;">{{ editId ? '✏️ 编辑博客' : '✍️ 新建博客' }}</h2>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <input v-model="form.title" class="input" placeholder="标题 *" />
        <input v-model="form.author" class="input" placeholder="作者" />
        <textarea v-model="form.content" class="input" placeholder="内容 *" rows="4" style="resize:vertical;"></textarea>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary" @click="submit">{{ editId ? '保存修改' : '发布' }}</button>
          <button class="btn btn-secondary" @click="cancelEdit">取消</button>
        </div>
      </div>
    </div>

    <!-- 加载中 -->
    <div v-if="store.loading" style="text-align:center;padding:40px;color:#9ca3af;">加载中...</div>

    <!-- 博客列表 -->
    <div v-else style="display:flex;flex-direction:column;gap:12px;">
      <div v-for="blog in store.blogs" :key="blog.id" class="card" style="transition:box-shadow .2s;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
          <div style="flex:1;min-width:0;">
            <RouterLink :to="`/blog/${blog.id}`"
              style="font-size:17px;font-weight:600;color:#6366f1;display:block;margin-bottom:4px;">
              {{ blog.title }}
            </RouterLink>
            <p style="font-size:13px;color:#9ca3af;margin-bottom:8px;">{{ blog.author }} · {{ blog.createdAt }}</p>
            <p style="font-size:14px;color:#6b7280;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;">
              {{ blog.content }}
            </p>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button class="btn btn-secondary btn-sm" @click="startEdit(blog)">编辑</button>
            <button class="btn btn-danger btn-sm" @click="store.deleteBlog(blog.id)">删除</button>
          </div>
        </div>
      </div>

      <div v-if="!store.loading && store.blogs.length === 0"
        style="text-align:center;padding:60px;color:#9ca3af;">
        暂无博客，点击右上角新建一篇吧 🎉
      </div>
    </div>
  </div>
</template>

<script setup>
// ✅ Composition API - 类比 React 函数组件 + Hooks
import { ref, reactive, onMounted } from 'vue'
import { useBlogStore } from '../stores/blog'

const store = useBlogStore()

// ref() 创建响应式基本值，类比 useState
const showForm = ref(false)
const editId = ref(null)

// reactive() 创建响应式对象，类比 useState({})
const form = reactive({ title: '', author: '', content: '' })

// onMounted - 类比 useEffect(() => {}, [])，组件挂载后执行
onMounted(() => store.fetchBlogs())

function startEdit(blog) {
  editId.value = blog.id
  Object.assign(form, { title: blog.title, author: blog.author, content: blog.content })
  showForm.value = true
}

function cancelEdit() {
  showForm.value = false
  editId.value = null
  Object.assign(form, { title: '', author: '', content: '' })
}

async function submit() {
  if (!form.title || !form.content) return alert('标题和内容不能为空')
  if (editId.value) {
    await store.updateBlog(editId.value, { ...form })
  } else {
    await store.createBlog({ ...form })
  }
  cancelEdit()
}
</script>
