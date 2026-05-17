import{o as C,a as s,c as n,b as e,F as v,f as m,k as l,w as g,v as M,e as c,t as d,s as U,u as V,r as a,x as O,y as R,q as I,z}from"./index-D-09D9Dn.js";const T={style:{display:"flex","flex-direction":"column",gap:"20px"}},w={class:"tabs"},B=["onClick"],L={key:0,class:"lesson-card"},$={class:"editor-area"},N={class:"preview-box"},P={key:1,class:"lesson-card"},S={class:"editor-area"},q={class:"preview-box"},F={key:2,class:"lesson-card"},W={style:{"overflow-x":"auto","margin-top":"12px"}},_={style:{width:"100%","border-collapse":"collapse","font-size":"13px"}},j={style:{padding:"10px",border:"1px solid #e5e7eb","font-family":"monospace",color:"#6366f1"}},A={style:{padding:"10px",border:"1px solid #e5e7eb","font-family":"monospace",color:"#f59e0b"}},H={style:{padding:"10px",border:"1px solid #e5e7eb",color:"#6b7280"}},K={__name:"Lifecycle",setup(G){const k=O({template:`<div style="padding:10px;background:#f0fdf4;border-radius:6px;font-size:13px;">
    ⏱️ 定时器运行中：<strong style="color:#16a34a;">{{ tick }}</strong> 秒
    <p style="color:#6b7280;font-size:12px;margin-top:4px;">隐藏此组件时定时器会被清理（查看控制台）</p>
  </div>`,setup(){const i=a(0),t=setInterval(()=>i.value++,1e3);return R(()=>{clearInterval(t),console.log("✅ 定时器已清理，防止内存泄漏")}),{tick:i}}}),E=[{id:"mounted",label:"onMounted"},{id:"unmounted",label:"onUnmounted"},{id:"compare",label:"完整对比表"}],r=a("mounted"),u=a(!1),f=a([]);function p(i,t="#6366f1"){f.value.push({msg:i,color:t,time:new Date().toLocaleTimeString()})}p("1️⃣ setup() 执行（同步）","#8b5cf6"),C(()=>{p("2️⃣ onMounted() 执行（DOM 已渲染）","#16a34a"),setTimeout(()=>p("3️⃣ 异步操作完成（如 fetch）","#0891b2"),500)});const b=a(`import { onMounted } from 'vue'

// setup() 先执行（同步）
console.log('1. setup 执行')

onMounted(() => {
  // DOM 渲染完成后执行
  console.log('2. onMounted 执行')
  
  // 适合：发请求、操作 DOM、初始化第三方库
  fetch('/api/blogs').then(res => res.json()).then(...)
})

// 对比 React:
// useEffect(() => { fetch... }, [])`),x=a(`import { ref, onMounted, onUnmounted } from 'vue'

const tick = ref(0)
let timer

onMounted(() => {
  timer = setInterval(() => tick.value++, 1000)
})

// 组件销毁时清理，防止内存泄漏
onUnmounted(() => {
  clearInterval(timer)
  console.log('定时器已清理')
})

// 对比 React:
// useEffect(() => {
//   const t = setInterval(...)
//   return () => clearInterval(t) // cleanup
// }, [])`),D=[{vue:"setup()",react:"函数组件体",desc:"组件初始化，同步执行"},{vue:"onMounted()",react:"useEffect(fn, [])",desc:"DOM 挂载完成"},{vue:"onUpdated()",react:"useEffect(fn)",desc:"数据更新后"},{vue:"onUnmounted()",react:"useEffect(() => () => cleanup, [])",desc:"组件销毁，清理副作用"},{vue:"onBeforeMount()",react:"无直接对应",desc:"DOM 挂载前"},{vue:"onErrorCaptured()",react:"ErrorBoundary",desc:"捕获子组件错误"}];return(i,t)=>(s(),n("div",T,[e("div",w,[(s(),n(v,null,m(E,o=>e("div",{key:o.id,class:I(["tab",{active:r.value===o.id}]),onClick:y=>r.value=o.id},d(o.label),11,B)),64))]),r.value==="mounted"?(s(),n("div",L,[t[5]||(t[5]=e("div",{class:"lesson-title"},"onMounted — 挂载完成",-1)),t[6]||(t[6]=e("div",{class:"lesson-desc"},[l(" 组件 DOM 渲染完成后执行，适合发请求、操作 DOM。"),e("br"),l(" 对比 React："),e("code",null,"useEffect(() => {}, [])"),l("（空依赖数组） ")],-1)),t[7]||(t[7]=e("div",{class:"lesson-compare"},"✅ React useEffect(fn, []) 等价于 onMounted；Vue 语义更清晰",-1)),t[8]||(t[8]=e("div",{class:"lesson-qa"},[l("❓ 面试题：setup() 和 onMounted 的执行顺序？"),e("br"),l("答：setup() 先执行（同步），onMounted 在 DOM 渲染后执行。")],-1)),e("div",$,[e("div",null,[t[3]||(t[3]=e("div",{class:"editor-label"},"CODE",-1)),g(e("textarea",{class:"code-edit","onUpdate:modelValue":t[0]||(t[0]=o=>b.value=o),rows:"12"},null,512),[[M,b.value]])]),e("div",null,[t[4]||(t[4]=e("div",{class:"editor-label"},"PREVIEW — 生命周期日志",-1)),e("div",N,[(s(!0),n(v,null,m(f.value,(o,y)=>(s(),n("div",{key:y,style:z(`padding:4px 8px;margin-bottom:4px;border-radius:4px;font-size:13px;background:${o.color}20;color:${o.color};`)},d(o.time)+" "+d(o.msg),5))),128))])])])])):c("",!0),r.value==="unmounted"?(s(),n("div",P,[t[12]||(t[12]=e("div",{class:"lesson-title"},"onUnmounted — 卸载时清理",-1)),t[13]||(t[13]=e("div",{class:"lesson-desc"},[l(" 组件销毁时执行，用于清理定时器、取消订阅等。"),e("br"),l(" 对比 React："),e("code",null,"useEffect(() => { return () => cleanup() }, [])")],-1)),t[14]||(t[14]=e("div",{class:"lesson-compare"},"✅ React 用 return 函数清理；Vue 用 onUnmounted 更直观",-1)),e("div",S,[e("div",null,[t[9]||(t[9]=e("div",{class:"editor-label"},"CODE",-1)),g(e("textarea",{class:"code-edit","onUpdate:modelValue":t[1]||(t[1]=o=>x.value=o),rows:"12"},null,512),[[M,x.value]])]),e("div",null,[t[11]||(t[11]=e("div",{class:"editor-label"},"PREVIEW — 定时器演示",-1)),e("div",q,[t[10]||(t[10]=e("p",{style:{"font-size":"13px",color:"#6b7280","margin-bottom":"8px"}},"切换显示/隐藏子组件，观察定时器是否被清理（看控制台）：",-1)),e("button",{class:"btn btn-primary btn-sm",onClick:t[2]||(t[2]=o=>u.value=!u.value)},d(u.value?"隐藏组件（触发 onUnmounted）":"显示组件"),1),u.value?(s(),U(V(k),{key:0,style:{"margin-top":"10px"}})):c("",!0)])])])])):c("",!0),r.value==="compare"?(s(),n("div",F,[t[16]||(t[16]=e("div",{class:"lesson-title"},"生命周期完整对比",-1)),t[17]||(t[17]=e("div",{class:"lesson-desc"},"Vue3 Composition API vs React Hooks 生命周期对照表",-1)),e("div",W,[e("table",_,[t[15]||(t[15]=e("thead",null,[e("tr",{style:{background:"#f3f4f6"}},[e("th",{style:{padding:"10px","text-align":"left",border:"1px solid #e5e7eb"}},"Vue3"),e("th",{style:{padding:"10px","text-align":"left",border:"1px solid #e5e7eb"}},"React 等价"),e("th",{style:{padding:"10px","text-align":"left",border:"1px solid #e5e7eb"}},"说明")])],-1)),e("tbody",null,[(s(),n(v,null,m(D,o=>e("tr",{key:o.vue},[e("td",j,d(o.vue),1),e("td",A,d(o.react),1),e("td",H,d(o.desc),1)])),64))])])])])):c("",!0)]))}};export{K as default};
