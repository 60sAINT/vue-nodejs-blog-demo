import{a as l,c as r,b as e,F as u,f as b,k as n,e as d,t as o,r as x,q as T,z as y}from"./index-D-09D9Dn.js";const h={style:{display:"flex","flex-direction":"column",gap:"20px"}},E={class:"tabs"},P=["onClick"],k={key:0,class:"lesson-card"},C={style:{"overflow-x":"auto","margin-top":"12px"}},O={style:{width:"100%","border-collapse":"collapse","font-size":"13px"}},S={style:{padding:"10px",border:"1px solid #e5e7eb"}},A={style:{padding:"10px",border:"1px solid #e5e7eb","font-family":"monospace",color:"#6366f1"}},_={style:{padding:"10px",border:"1px solid #e5e7eb",color:"#374151"}},z={style:{padding:"10px",border:"1px solid #e5e7eb","font-family":"monospace",color:"#6b7280"}},R={key:1,class:"lesson-card"},q={key:2,class:"lesson-card"},H={key:3,class:"lesson-card"},I={style:{display:"flex","flex-direction":"column",gap:"10px","margin-top":"12px"}},w={style:{"font-size":"13px",color:"#6366f1",flex:"1"}},U=["onClick"],G={key:0,style:{"margin-top":"12px"}},L={class:"code-block",style:{"font-size":"12px","max-height":"200px","overflow-y":"auto"}},N=`// Express 处理 CORS
const cors = require('cors')

// 方式1：允许所有来源（开发环境）
app.use(cors())

// 方式2：精确配置（生产环境）
app.use(cors({
  origin: 'http://localhost:5173',  // 只允许前端地址
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

// 方式3：手动设置响应头
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE')
  if (req.method === 'OPTIONS') {
    // 处理预检请求
    return res.status(204).end()
  }
  next()
})`,$=`// 统一错误处理
// 1. 路由中 try/catch
app.get('/api/blogs/:id', async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ 
        success: false, 
        error: '博客不存在' 
      })
    }
    res.json({ success: true, data: blog })
  } catch (err) {
    next(err)  // 传给错误中间件
  }
})

// 2. 全局错误中间件（放在最后）
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    success: false,
    error: err.message || '服务器内部错误'
  })
})`,j=`{
  "success": true,
  "data": {
    "id": 1,
    "title": "Vue3 学习笔记",
    "author": "小明",
    "content": "...",
    "createdAt": "2024-01-01"
  }
}`,D=`{
  "success": false,
  "error": "博客不存在"
}

// HTTP 状态码：
// 200 - 成功
// 201 - 创建成功
// 400 - 请求参数错误
// 404 - 资源不存在
// 500 - 服务器错误`,K={__name:"RestAPI",setup(B){const g=[{id:"rest",label:"RESTful 规范"},{id:"cors",label:"CORS 跨域"},{id:"error",label:"错误处理"},{id:"test",label:"🧪 API 测试"}],a=x("rest"),m=[{method:"GET",path:"/api/blogs",action:"获取所有博客",status:"200 OK",color:"#16a34a"},{method:"GET",path:"/api/blogs/:id",action:"获取单篇博客",status:"200 / 404",color:"#16a34a"},{method:"POST",path:"/api/blogs",action:"创建博客",status:"201 Created",color:"#2563eb"},{method:"PUT",path:"/api/blogs/:id",action:"更新博客（全量）",status:"200 OK",color:"#d97706"},{method:"DELETE",path:"/api/blogs/:id",action:"删除博客",status:"200 OK",color:"#dc2626"}],f=[{method:"GET",path:"/api/blogs",color:"#16a34a"},{method:"POST",path:"/api/blogs",color:"#2563eb",body:{title:"测试博客",author:"测试",content:"测试内容"}},{method:"GET",path:"/api/blogs/1",color:"#16a34a"}],p=x("");async function v(i){try{const s={method:i.method,headers:{"Content-Type":"application/json"}};i.body&&(s.body=JSON.stringify(i.body));const c=await(await fetch(i.path,s)).json();p.value=JSON.stringify(c,null,2)}catch(s){p.value=`错误: ${s.message}

请确保后端服务运行在 3001 端口
运行命令: cd backend && npm start`}}return(i,s)=>(l(),r("div",h,[e("div",E,[(l(),r(u,null,b(g,t=>e("div",{key:t.id,class:T(["tab",{active:a.value===t.id}]),onClick:c=>a.value=t.id},o(t.label),11,P)),64))]),a.value==="rest"?(l(),r("div",k,[s[1]||(s[1]=e("div",{class:"lesson-title"},"RESTful API 设计规范",-1)),s[2]||(s[2]=e("div",{class:"lesson-desc"}," REST 用 HTTP 方法（GET/POST/PUT/DELETE）+ 资源路径表达操作，无状态。 ",-1)),e("div",C,[e("table",O,[s[0]||(s[0]=e("thead",null,[e("tr",{style:{background:"#f3f4f6"}},[e("th",{style:{padding:"10px","text-align":"left",border:"1px solid #e5e7eb"}},"HTTP 方法"),e("th",{style:{padding:"10px","text-align":"left",border:"1px solid #e5e7eb"}},"路径"),e("th",{style:{padding:"10px","text-align":"left",border:"1px solid #e5e7eb"}},"操作"),e("th",{style:{padding:"10px","text-align":"left",border:"1px solid #e5e7eb"}},"状态码")])],-1)),e("tbody",null,[(l(),r(u,null,b(m,t=>e("tr",{key:t.method+t.path},[e("td",S,[e("span",{style:y(`background:${t.color}20;color:${t.color};padding:2px 8px;border-radius:4px;font-family:monospace;font-weight:600;`)},o(t.method),5)]),e("td",A,o(t.path),1),e("td",_,o(t.action),1),e("td",z,o(t.status),1)])),64))])])]),s[3]||(s[3]=e("div",{class:"lesson-qa",style:{"margin-top":"16px"}},[n("❓ 面试题：PUT 和 PATCH 的区别？"),e("br"),n(" 答：PUT 是全量更新（替换整个资源），PATCH 是部分更新（只更新指定字段）。本项目用 PUT 简化实现。")],-1))])):d("",!0),a.value==="cors"?(l(),r("div",R,[s[4]||(s[4]=e("div",{class:"lesson-title"},"CORS 跨域处理",-1)),s[5]||(s[5]=e("div",{class:"lesson-desc"},[n(" 浏览器同源策略阻止跨域请求。后端通过设置响应头 "),e("code",null,"Access-Control-Allow-Origin"),n(" 允许跨域。 ")],-1)),s[6]||(s[6]=e("div",{class:"lesson-qa"},[n("❓ 面试题：什么是 CORS 预检请求（preflight）？"),e("br"),n(" 答：非简单请求（如 PUT/DELETE 或自定义 Header）会先发 OPTIONS 请求询问服务器是否允许，服务器返回允许后才发真正的请求。")],-1)),e("pre",{class:"code-block",style:{"margin-top":"12px"}},o(N))])):d("",!0),a.value==="error"?(l(),r("div",q,[s[10]||(s[10]=e("div",{class:"lesson-title"},"错误处理最佳实践",-1)),s[11]||(s[11]=e("div",{class:"lesson-desc"}," 统一错误处理：使用 try/catch + 错误中间件，返回标准格式的错误响应。 ",-1)),e("pre",{class:"code-block",style:{"margin-top":"12px"}},o($)),e("div",{style:{"margin-top":"16px"}},[s[9]||(s[9]=e("div",{class:"editor-label",style:{"margin-bottom":"8px"}},"本项目 API 响应格式",-1)),e("div",{style:{display:"grid","grid-template-columns":"1fr 1fr",gap:"12px"}},[e("div",null,[s[7]||(s[7]=e("p",{style:{"font-size":"12px",color:"#16a34a","font-weight":"600","margin-bottom":"4px"}},"✅ 成功响应",-1)),e("pre",{class:"code-block",style:{"font-size":"12px"}},o(j))]),e("div",null,[s[8]||(s[8]=e("p",{style:{"font-size":"12px",color:"#dc2626","font-weight":"600","margin-bottom":"4px"}},"❌ 错误响应",-1)),e("pre",{class:"code-block",style:{"font-size":"12px"}},o(D))])])])])):d("",!0),a.value==="test"?(l(),r("div",H,[s[13]||(s[13]=e("div",{class:"lesson-title"},"🧪 实时 API 测试",-1)),s[14]||(s[14]=e("div",{class:"lesson-desc"},"直接测试本项目的后端 API（需要后端服务运行在 3001 端口）",-1)),e("div",I,[(l(),r(u,null,b(f,t=>e("div",{key:t.label,style:{display:"flex","align-items":"center",gap:"8px"}},[e("span",{style:y(`background:${t.color}20;color:${t.color};padding:2px 8px;border-radius:4px;font-family:monospace;font-size:12px;font-weight:600;width:60px;text-align:center;`)},o(t.method),5),e("code",w,o(t.path),1),e("button",{class:"btn btn-secondary btn-sm",onClick:c=>v(t)},"测试",8,U)])),64))]),p.value?(l(),r("div",G,[s[12]||(s[12]=e("div",{class:"editor-label",style:{"margin-bottom":"4px"}},"响应结果",-1)),e("pre",L,o(p.value),1)])):d("",!0)])):d("",!0)]))}};export{K as default};
