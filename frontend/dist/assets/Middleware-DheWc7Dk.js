import{a as n,c as r,b as e,F as c,f as u,k as a,t as l,e as x,w as f,v as k,r as m,q as w,z as _}from"./index-D-09D9Dn.js";const q={style:{display:"flex","flex-direction":"column",gap:"20px"}},h={class:"tabs"},z=["onClick"],C={key:0,class:"lesson-card"},E={key:1,class:"lesson-card"},j={style:{display:"flex","flex-direction":"column",gap:"12px","margin-top":"12px"}},$={style:{display:"flex","align-items":"center",gap:"8px","margin-bottom":"8px"}},K={style:{"font-size":"18px"}},N={style:{"font-size":"14px",color:"#1f2937"}},T={style:{"font-size":"13px",color:"#6b7280","margin-bottom":"8px"}},V={class:"code-block",style:{"font-size":"12px"}},O={key:2,class:"lesson-card"},S={class:"editor-area"},B={class:"preview-box"},D=`// Express 中间件 = (req, res, next) => void
const express = require('express')
const app = express()

// 中间件1：日志
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`)
  next()  // ⚠️ 必须调用 next()，否则请求卡住
})

// 中间件2：认证
app.use((req, res, next) => {
  if (!req.headers.token) {
    return res.status(401).json({ error: '未授权' })
    // 不调用 next()，请求在此终止
  }
  next()
})

// 路由处理（也是中间件）
app.get('/api/data', (req, res) => {
  res.json({ data: 'hello' })
})

// 错误处理中间件（4个参数）
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message })
})`,F={__name:"Middleware",setup(M){const b=[{id:"concept",label:"中间件原理"},{id:"types",label:"中间件类型"},{id:"onion",label:"洋葱模型"}],i=m("concept"),g=[{icon:"🌍",name:"应用级中间件",desc:"app.use() 注册，对所有请求生效",code:`app.use(express.json())      // 解析 JSON body
app.use(cors())              // 处理跨域
app.use('/api', authMiddleware)  // 只对 /api 路径生效`},{icon:"🛣️",name:"路由级中间件",desc:"Router 上注册，只对特定路由生效",code:`const router = express.Router()
router.use((req, res, next) => {
  console.log('路由中间件')
  next()
})
app.use('/api', router)`},{icon:"❌",name:"错误处理中间件",desc:"4个参数 (err, req, res, next)，必须放在最后",code:`app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ 
    error: err.message 
  })
})`},{icon:"📦",name:"内置中间件",desc:"Express 自带的常用中间件",code:`app.use(express.json())           // 解析 JSON
app.use(express.urlencoded())     // 解析表单
app.use(express.static('public')) // 静态文件`}],v=m(`// Koa 洋葱模型
const Koa = require('koa')
const app = new Koa()

// 中间件1（最外层）
app.use(async (ctx, next) => {
  console.log('1 进入')
  await next()          // 等待内层执行完
  console.log('1 退出') // 内层执行完后继续
})

// 中间件2
app.use(async (ctx, next) => {
  console.log('2 进入')
  await next()
  console.log('2 退出')
})

// 中间件3（最内层）
app.use(async (ctx) => {
  console.log('3 处理请求')
  ctx.body = 'Hello'
})

// 输出：1进入 → 2进入 → 3处理 → 2退出 → 1退出`),p=m([]);async function y(){p.value=[];const t=p.value,s=o=>new Promise(d=>setTimeout(d,o));t.push({msg:"→ 请求进入",color:"#374151",indent:0}),await s(200),t.push({msg:"→ 中间件1 进入（日志）",color:"#6366f1",indent:0}),await s(200),t.push({msg:"  → 中间件2 进入（认证）",color:"#0891b2",indent:1}),await s(200),t.push({msg:"    → 中间件3 处理请求",color:"#059669",indent:2}),await s(200),t.push({msg:"  ← 中间件2 退出",color:"#0891b2",indent:1}),await s(200),t.push({msg:"← 中间件1 退出（记录耗时）",color:"#6366f1",indent:0}),await s(200),t.push({msg:"← 响应返回",color:"#374151",indent:0})}return(t,s)=>(n(),r("div",q,[e("div",h,[(n(),r(c,null,u(b,o=>e("div",{key:o.id,class:w(["tab",{active:i.value===o.id}]),onClick:d=>i.value=o.id},l(o.label),11,z)),64))]),i.value==="concept"?(n(),r("div",C,[s[1]||(s[1]=e("div",{class:"lesson-title"},"Express 中间件原理",-1)),s[2]||(s[2]=e("div",{class:"lesson-desc"},[a(" 中间件是 "),e("code",null,"(req, res, next) => void"),a(" 函数。调用 "),e("code",null,"next()"),a(' 传递给下一个中间件，形成"管道"。'),e("br"),a(" 不调用 "),e("code",null,"next()"),a(" 则请求在此终止。 ")],-1)),s[3]||(s[3]=e("div",{class:"lesson-qa"},[a("❓ 面试题：Express 中间件的执行顺序？"),e("br"),a(" 答：按 app.use() 的注册顺序执行。每个中间件调用 next() 才会继续，否则请求停止。错误处理中间件有 4 个参数 (err, req, res, next)。")],-1)),e("pre",{class:"code-block",style:{"margin-top":"12px"}},l(D))])):x("",!0),i.value==="types"?(n(),r("div",E,[s[4]||(s[4]=e("div",{class:"lesson-title"},"中间件类型",-1)),e("div",j,[(n(),r(c,null,u(g,o=>e("div",{key:o.name,style:{border:"1px solid #e5e7eb","border-radius":"8px",padding:"14px"}},[e("div",$,[e("span",K,l(o.icon),1),e("strong",N,l(o.name),1)]),e("p",T,l(o.desc),1),e("pre",V,l(o.code),1)])),64))])])):x("",!0),i.value==="onion"?(n(),r("div",O,[s[7]||(s[7]=e("div",{class:"lesson-title"},"洋葱模型（Koa 风格）",-1)),s[8]||(s[8]=e("div",{class:"lesson-desc"},' Koa 使用 async/await 中间件，形成"洋葱模型"：请求进入时从外到内，响应时从内到外。 ',-1)),e("div",S,[e("div",null,[s[5]||(s[5]=e("div",{class:"editor-label"},"CODE",-1)),f(e("textarea",{class:"code-edit","onUpdate:modelValue":s[0]||(s[0]=o=>v.value=o),rows:"18"},null,512),[[k,v.value]])]),e("div",null,[s[6]||(s[6]=e("div",{class:"editor-label"},"PREVIEW — 模拟洋葱执行",-1)),e("div",B,[e("button",{class:"btn btn-primary btn-sm",onClick:y,style:{"margin-bottom":"10px"}},"▶ 模拟请求"),(n(!0),r(c,null,u(p.value,(o,d)=>(n(),r("div",{key:d,style:_(`padding:3px 8px;margin-bottom:3px;border-radius:4px;font-size:13px;font-family:monospace;background:${o.color}15;color:${o.color};margin-left:${o.indent*16}px;`)},l(o.msg),5))),128))])])])])):x("",!0)]))}};export{F as default};
