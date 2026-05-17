<template>
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="tabs">
      <div v-for="t in tabs" :key="t.id" class="tab" :class="{active:activeTab===t.id}" @click="activeTab=t.id">
        {{ t.label }}
      </div>
    </div>

    <!-- CommonJS -->
    <div v-if="activeTab==='cjs'" class="lesson-card">
      <div class="lesson-title">CommonJS (CJS) — Node.js 默认</div>
      <div class="lesson-desc">
        Node.js 最初的模块系统，使用 <code>require()</code> 同步加载，<code>module.exports</code> 导出。<br>
        文件扩展名 <code>.js</code>（package.json 无 "type":"module"）或 <code>.cjs</code>
      </div>
      <div class="lesson-qa">❓ 面试题：CommonJS 和 ES Modules 的区别？<br>
        答：① CJS 同步加载（require），ESM 异步加载（import）② CJS 运行时解析，ESM 编译时静态分析（支持 Tree Shaking）③ CJS 导出值的拷贝，ESM 导出值的引用（live binding）</div>

      <pre class="code-block" style="margin-top:12px;">{{ cjsCode }}</pre>
    </div>

    <!-- ESM -->
    <div v-if="activeTab==='esm'" class="lesson-card">
      <div class="lesson-title">ES Modules (ESM) — 现代标准</div>
      <div class="lesson-desc">
        浏览器和现代 Node.js 支持，使用 <code>import/export</code>，支持静态分析和 Tree Shaking。<br>
        Node.js 中需要 package.json 设置 <code>"type": "module"</code> 或使用 <code>.mjs</code> 扩展名。
      </div>
      <div class="lesson-compare">✅ 前端（Vite/Webpack）默认使用 ESM；Node.js 后端默认 CJS，可配置为 ESM</div>

      <pre class="code-block" style="margin-top:12px;">{{ esmCode }}</pre>
    </div>

    <!-- 对比表 -->
    <div v-if="activeTab==='compare'" class="lesson-card">
      <div class="lesson-title">CJS vs ESM 完整对比</div>

      <div style="overflow-x:auto;margin-top:12px;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f3f4f6;">
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">特性</th>
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">CommonJS</th>
              <th style="padding:10px;text-align:left;border:1px solid #e5e7eb;">ES Modules</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in compareTable" :key="row.feature">
              <td style="padding:10px;border:1px solid #e5e7eb;font-weight:600;color:#374151;">{{ row.feature }}</td>
              <td style="padding:10px;border:1px solid #e5e7eb;font-family:monospace;color:#dc2626;">{{ row.cjs }}</td>
              <td style="padding:10px;border:1px solid #e5e7eb;font-family:monospace;color:#16a34a;">{{ row.esm }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="lesson-qa" style="margin-top:16px;">❓ 面试题：为什么 ESM 支持 Tree Shaking 而 CJS 不支持？<br>
        答：ESM 是静态结构，import/export 在编译时确定，打包工具可以分析哪些代码未被使用并删除。CJS 的 require() 是动态的（可以在 if 里），无法静态分析。</div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const tabs = [
  { id: 'cjs', label: 'CommonJS' },
  { id: 'esm', label: 'ES Modules' },
  { id: 'compare', label: '对比表' },
]
const activeTab = ref('cjs')

const cjsCode = `// ===== CommonJS (CJS) =====
// 导出
// math.js
function add(a, b) { return a + b }
module.exports = { add }          // 导出对象
module.exports.PI = 3.14          // 导出属性

// 导入（同步，运行时解析）
const { add } = require('./math') // 解构导入
const math = require('./math')    // 整体导入
const fs = require('fs')          // 内置模块

// 特点：
// ✅ Node.js 默认，兼容性好
// ✅ 可以动态 require（在 if/for 里）
// ❌ 同步加载，不适合浏览器
// ❌ 不支持 Tree Shaking`

const esmCode = `// ===== ES Modules (ESM) =====
// 导出
// math.js
export function add(a, b) { return a + b }
export const PI = 3.14
export default class Calculator {}  // 默认导出

// 导入（异步，编译时静态分析）
import { add, PI } from './math.js' // 命名导入
import Calculator from './math.js'  // 默认导入
import * as math from './math.js'   // 全部导入

// 动态导入（懒加载）
const module = await import('./math.js')

// Node.js 使用 ESM 需要：
// package.json: { "type": "module" }
// 或文件名改为 .mjs

// 特点：
// ✅ 浏览器原生支持
// ✅ 静态分析，支持 Tree Shaking
// ✅ 异步加载
// ❌ Node.js 需要额外配置`

const compareTable = [
  { feature: '语法', cjs: 'require() / module.exports', esm: 'import / export' },
  { feature: '加载方式', cjs: '同步（阻塞）', esm: '异步（非阻塞）' },
  { feature: '解析时机', cjs: '运行时动态解析', esm: '编译时静态分析' },
  { feature: 'Tree Shaking', cjs: '❌ 不支持', esm: '✅ 支持' },
  { feature: '动态导入', cjs: '✅ require() 可在任意位置', esm: '需用 import()' },
  { feature: '导出类型', cjs: '值的拷贝', esm: '值的引用（live binding）' },
  { feature: 'Node.js', cjs: '默认支持', esm: '需 "type":"module"' },
  { feature: '浏览器', cjs: '❌ 需打包', esm: '✅ 原生支持' },
]
</script>
