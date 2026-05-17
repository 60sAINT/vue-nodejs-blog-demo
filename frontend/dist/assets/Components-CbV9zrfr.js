import{a as n,c as d,b as e,F as C,f as k,k as o,w as a,v as u,t as r,e as m,z as g,r as l,q as V}from"./index-D-09D9Dn.js";const P={style:{display:"flex","flex-direction":"column",gap:"20px"}},R={class:"tabs"},E=["onClick"],z={key:0,class:"lesson-card"},I={class:"editor-area"},w={class:"preview-box"},j={style:{"margin-bottom":"10px"}},A={style:{border:"2px dashed #6366f1","border-radius":"6px",padding:"10px"}},N={style:{"font-size":"14px"}},O={style:{color:"#6366f1"}},T={key:1,class:"lesson-card"},D={class:"editor-area"},U={class:"preview-box"},$={style:{"font-size":"13px",color:"#6b7280","margin-bottom":"8px"}},B={style:{color:"#6366f1"}},M={style:{border:"2px dashed #f59e0b","border-radius":"6px",padding:"10px"}},S={style:{display:"flex",gap:"6px"}},q={key:2,class:"lesson-card"},G={class:"editor-area"},W={class:"preview-box"},F={style:{border:"2px solid #6366f1","border-radius":"6px",padding:"10px","margin-bottom":"8px"}},H={style:{border:"2px dashed #e5e7eb","border-radius":"6px",padding:"10px","margin-bottom":"8px"}},L={style:{"font-size":"14px","margin-top":"4px"}},J={key:3,class:"lesson-card"},K=`export default {
  data() {
    return { count: 0 }
  },
  computed: {
    double() { return this.count * 2 }
  },
  methods: {
    increment() { this.count++ }
  },
  mounted() {
    console.log('mounted')
  }
}`,Q=`<script setup>
import { ref, computed, onMounted } from 'vue'

// 逻辑聚合在一起
const count = ref(0)
const double = computed(() => count.value * 2)
function increment() { count.value++ }

onMounted(() => {
  console.log('mounted')
})
<\/script>`,h={__name:"Components",setup(X){const y=[{id:"props",label:"Props 父传子"},{id:"emit",label:"Emit 子传父"},{id:"provide",label:"provide/inject"},{id:"api",label:"Composition vs Options"}],i=l("props"),v=l("Vue学习者"),b=l(`<!-- 父组件 -->
<Child :name="parentName" :age="18" />

<!-- 子组件 Child.vue -->
<script setup>
const props = defineProps({
  name: String,
  age: { type: Number, default: 0 }
})
<\/script>
<template>
  <p>{{ props.name }}, {{ props.age }}岁</p>
</template>

// 对比 React:
// function Child({ name, age = 0 }) { ... }`),x=l(""),f=l(`<!-- 子组件 -->
<script setup>
const emit = defineEmits(['greet', 'update'])

function sendGreet() {
  emit('greet', '你好！')  // 触发事件
}
<\/script>

<!-- 父组件 -->
<Child @greet="msg => console.log(msg)" />

// 对比 React:
// <Child onGreet={msg => console.log(msg)} />
// // 子组件: props.onGreet('你好！')`),p=l("#6366f1"),c=l(`// 祖先组件
import { provide, ref } from 'vue'
const theme = ref('#6366f1')
provide('theme', theme)  // 提供响应式数据

// 深层子组件（跳过中间层）
import { inject } from 'vue'
const theme = inject('theme')  // 注入

// 对比 React:
// const ThemeCtx = createContext('#6366f1')
// <ThemeCtx.Provider value={theme}>
// const theme = useContext(ThemeCtx)`);return(Y,t)=>(n(),d("div",P,[e("div",R,[(n(),d(C,null,k(y,s=>e("div",{key:s.id,class:V(["tab",{active:i.value===s.id}]),onClick:Z=>i.value=s.id},r(s.label),11,E)),64))]),i.value==="props"?(n(),d("div",z,[t[13]||(t[13]=e("div",{class:"lesson-title"},"Props — 父传子",-1)),t[14]||(t[14]=e("div",{class:"lesson-desc"},[o(" 父组件通过 "),e("code",null,':propName="value"'),o(" 传递数据，子组件用 "),e("code",null,"defineProps()"),o(" 接收。"),e("br"),o(" 对比 React：完全一样，React 也是 props 传递，只是语法不同。 ")],-1)),t[15]||(t[15]=e("div",{class:"lesson-compare"},`✅ React: <Child name="x" /> → function Child({name}) {}；Vue: :name="x" → defineProps(['name'])`,-1)),e("div",I,[e("div",null,[t[7]||(t[7]=e("div",{class:"editor-label"},"CODE",-1)),a(e("textarea",{class:"code-edit","onUpdate:modelValue":t[0]||(t[0]=s=>b.value=s),rows:"14"},null,512),[[u,b.value]])]),e("div",null,[t[12]||(t[12]=e("div",{class:"editor-label"},"PREVIEW",-1)),e("div",w,[e("div",j,[t[8]||(t[8]=e("label",{style:{"font-size":"13px",color:"#6b7280"}},"父组件修改 props：",-1)),a(e("input",{"onUpdate:modelValue":t[1]||(t[1]=s=>v.value=s),class:"input",style:{"margin-top":"4px"},placeholder:"输入名字"},null,512),[[u,v.value]])]),e("div",A,[t[11]||(t[11]=e("p",{style:{"font-size":"11px",color:"#9ca3af","margin-bottom":"4px"}},"子组件（接收 props）",-1)),e("p",N,[t[9]||(t[9]=o("你好，",-1)),e("strong",O,r(v.value||"(空)"),1),t[10]||(t[10]=o("！",-1))])])])])])])):m("",!0),i.value==="emit"?(n(),d("div",T,[t[20]||(t[20]=e("div",{class:"lesson-title"},"Emit — 子传父",-1)),t[21]||(t[21]=e("div",{class:"lesson-desc"},[o(" 子组件通过 "),e("code",null,"emit('eventName', data)"),o(" 向父组件发送事件。"),e("br"),o(" 对比 React：React 通过传递回调函数实现，Vue 用 emit 事件机制。 ")],-1)),t[22]||(t[22]=e("div",{class:"lesson-compare"},`✅ React: <Child onClick={fn} /> → props.onClick(data)；Vue: @click="fn" → emit('click', data)`,-1)),t[23]||(t[23]=e("div",{class:"lesson-qa"},[o("❓ 面试题：Vue 组件通信方式有哪些？"),e("br"),o("答：① Props/Emit（父子）② provide/inject（跨层级）③ Pinia（全局状态）④ EventBus（不推荐）")],-1)),e("div",D,[e("div",null,[t[16]||(t[16]=e("div",{class:"editor-label"},"CODE",-1)),a(e("textarea",{class:"code-edit","onUpdate:modelValue":t[2]||(t[2]=s=>f.value=s),rows:"14"},null,512),[[u,f.value]])]),e("div",null,[t[19]||(t[19]=e("div",{class:"editor-label"},"PREVIEW",-1)),e("div",U,[e("p",$,[t[17]||(t[17]=o("父组件收到的消息：",-1)),e("strong",B,r(x.value||"(等待子组件发送)"),1)]),e("div",M,[t[18]||(t[18]=e("p",{style:{"font-size":"11px",color:"#9ca3af","margin-bottom":"6px"}},"子组件（发送 emit）",-1)),e("div",S,[e("button",{class:"btn btn-primary btn-sm",onClick:t[3]||(t[3]=s=>x.value="来自子组件的问候 👋")},"emit('greet')"),e("button",{class:"btn btn-secondary btn-sm",onClick:t[4]||(t[4]=s=>x.value="子组件数据: "+Date.now())},"emit('data')")])])])])])])):m("",!0),i.value==="provide"?(n(),d("div",q,[t[30]||(t[30]=e("div",{class:"lesson-title"},"provide / inject — 跨层级通信",-1)),t[31]||(t[31]=e("div",{class:"lesson-desc"},[o(" 祖先组件 "),e("code",null,"provide(key, value)"),o(" 提供数据，任意后代 "),e("code",null,"inject(key)"),o(" 注入。"),e("br"),o(" 对比 React："),e("code",null,"React.createContext + useContext"),o("，概念完全一致。 ")],-1)),t[32]||(t[32]=e("div",{class:"lesson-compare"},"✅ React Context: createContext → Provider → useContext；Vue: provide → inject，更简洁",-1)),e("div",G,[e("div",null,[t[24]||(t[24]=e("div",{class:"editor-label"},"CODE",-1)),a(e("textarea",{class:"code-edit","onUpdate:modelValue":t[5]||(t[5]=s=>c.value=s),rows:"14"},null,512),[[u,c.value]])]),e("div",null,[t[29]||(t[29]=e("div",{class:"editor-label"},"PREVIEW",-1)),e("div",W,[e("div",F,[t[25]||(t[25]=e("p",{style:{"font-size":"11px",color:"#9ca3af"}},"祖先组件 (provide)",-1)),a(e("input",{"onUpdate:modelValue":t[6]||(t[6]=s=>p.value=s),class:"input",style:{"margin-top":"4px"},placeholder:"主题色 (如 #6366f1)"},null,512),[[u,p.value]])]),e("div",H,[t[28]||(t[28]=e("p",{style:{"font-size":"11px",color:"#9ca3af"}},"中间层组件（不需要传递）",-1)),e("div",{style:g(`border:2px dashed ${p.value||"#6366f1"};border-radius:6px;padding:10px;margin-top:6px;`)},[t[27]||(t[27]=e("p",{style:{"font-size":"11px",color:"#9ca3af"}},"深层子组件 (inject)",-1)),e("p",L,[t[26]||(t[26]=o("主题色：",-1)),e("strong",{style:g(`color:${p.value||"#6366f1"}`)},r(p.value||"#6366f1"),5)])],4)])])])])])):m("",!0),i.value==="api"?(n(),d("div",J,[t[35]||(t[35]=e("div",{class:"lesson-title"},"Composition API vs Options API",-1)),t[36]||(t[36]=e("div",{class:"lesson-desc"}," Vue3 推荐 Composition API（类比 React Hooks），Options API 是 Vue2 风格（类比 Class 组件）。 ",-1)),t[37]||(t[37]=e("div",{class:"lesson-qa"},[o("❓ 面试题：为什么 Vue3 推出 Composition API？"),e("br"),o("答：① 逻辑复用更好（自定义 Hook）② 相关逻辑聚合（不像 Options API 分散在 data/methods/computed）③ 更好的 TypeScript 支持")],-1)),e("div",{style:{display:"grid","grid-template-columns":"1fr 1fr",gap:"12px","margin-top":"12px"}},[e("div",null,[t[33]||(t[33]=e("div",{class:"editor-label",style:{"margin-bottom":"6px"}},"Options API（Vue2 风格）",-1)),e("pre",{class:"code-block",style:{"font-size":"12px"}},r(K))]),e("div",null,[t[34]||(t[34]=e("div",{class:"editor-label",style:{"margin-bottom":"6px"}},"Composition API（Vue3 推荐）",-1)),e("pre",{class:"code-block",style:{"font-size":"12px"}},r(Q))])])])):m("",!0)]))}};export{h as default};
