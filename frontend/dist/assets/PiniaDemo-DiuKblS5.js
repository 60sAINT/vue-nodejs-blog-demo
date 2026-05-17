import{a as d,c as u,b as e,F as C,f as S,k as s,w as x,v as f,t as r,u as i,e as m,d as k,r as c,p as V,q as P}from"./index-D-09D9Dn.js";const z={style:{display:"flex","flex-direction":"column",gap:"20px"}},E={class:"tabs"},R=["onClick"],N={key:0,class:"lesson-card"},T={class:"editor-area"},Z={class:"preview-box"},w={style:{"font-size":"13px",color:"#6b7280","margin-bottom":"8px"}},B={style:{"font-size":"24px",color:"#6366f1"}},$={style:{"font-size":"13px",color:"#6b7280","margin-bottom":"12px"}},D={style:{color:"#f59e0b"}},I={style:{display:"flex",gap:"6px"}},M={key:1,class:"lesson-card"},A={class:"editor-area"},q={class:"preview-box"},F={style:{display:"grid","grid-template-columns":"1fr 1fr",gap:"8px"}},O={style:{border:"2px dashed #6366f1","border-radius":"6px",padding:"10px"}},U={style:{"font-size":"14px","margin-bottom":"6px"}},W={style:{color:"#6366f1"}},j={style:{border:"2px dashed #f59e0b","border-radius":"6px",padding:"10px"}},K={style:{"font-size":"14px","margin-bottom":"6px"}},L={style:{color:"#f59e0b"}},G={key:2,class:"lesson-card"},H=`// Vuex（繁琐）
const store = createStore({
  state: { count: 0 },
  mutations: {
    // 必须通过 mutation 修改
    INCREMENT(state) { state.count++ }
  },
  actions: {
    increment({ commit }) {
      commit('INCREMENT')  // 两层调用
    }
  },
  getters: {
    double: state => state.count * 2
  }
})`,J=`// Pinia（简洁）
const useStore = defineStore('x', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)
  
  // 直接修改，无需 mutations
  function increment() { count.value++ }
  
  return { count, double, increment }
})`,Q=`// React Zustand（对比）
const useStore = create((set) => ({
  count: 0,
  double: 0,
  increment: () => set(state => ({
    count: state.count + 1,
    double: (state.count + 1) * 2
  }))
}))`,h={__name:"PiniaDemo",setup(X){const n=k("counter-demo",()=>{const l=c(0),t=V(()=>l.value*2);function o(){l.value++}function v(){l.value--}function g(){l.value=0}return{count:l,double:t,increment:o,decrement:v,reset:g}})(),y=[{id:"basic",label:"基础用法"},{id:"share",label:"跨组件共享"},{id:"compare",label:"vs Vuex vs Zustand"}],a=c("basic"),p=c(`// stores/counter.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  // state - 类比 useState
  const count = ref(0)
  
  // getters - 类比 useMemo / computed
  const double = computed(() => count.value * 2)
  
  // actions - 直接修改，无需 mutations！
  function increment() { count.value++ }
  function reset() { count.value = 0 }
  
  return { count, double, increment, reset }
})

// 组件中使用
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()
store.increment()  // 调用 action`),b=c(`// 任意组件都可以使用同一个 store
// 组件 A
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()
store.increment()  // 修改全局状态

// 组件 B（自动同步）
import { useCounterStore } from '@/stores/counter'
const store = useCounterStore()
// store.count 自动更新！

// 对比 React Zustand:
// const count = useStore(state => state.count)`);return(l,t)=>(d(),u("div",z,[e("div",E,[(d(),u(C,null,S(y,o=>e("div",{key:o.id,class:P(["tab",{active:a.value===o.id}]),onClick:v=>a.value=o.id},r(o.label),11,R)),64))]),a.value==="basic"?(d(),u("div",N,[t[12]||(t[12]=e("div",{class:"lesson-title"},"🍍 Pinia 基础 — defineStore",-1)),t[13]||(t[13]=e("div",{class:"lesson-desc"},[s(" Pinia 是 Vue3 官方推荐的状态管理库，类比 React 的 Zustand。"),e("br"),e("strong",null,"为什么不用 Vuex？"),s(" Pinia 更简洁（无 mutations）、完整 TS 支持、支持 Composition API 风格。 ")],-1)),t[14]||(t[14]=e("div",{class:"lesson-compare"},"✅ Vuex 需要 state/mutations/actions/getters 四层；Pinia 只需 state + actions",-1)),t[15]||(t[15]=e("div",{class:"lesson-qa"},[s("❓ 面试题：Pinia 和 Vuex 的区别？"),e("br"),s("答：① Pinia 无 mutations，直接修改 state ② 支持多个 store，无需嵌套模块 ③ 完整 TypeScript 支持 ④ 体积更小（1KB）")],-1)),e("div",T,[e("div",null,[t[7]||(t[7]=e("div",{class:"editor-label"},"CODE",-1)),x(e("textarea",{class:"code-edit","onUpdate:modelValue":t[0]||(t[0]=o=>p.value=o),rows:"16"},null,512),[[f,p.value]])]),e("div",null,[t[11]||(t[11]=e("div",{class:"editor-label"},"PREVIEW — 计数器 Store",-1)),e("div",Z,[e("p",w,[t[8]||(t[8]=s("count = ",-1)),e("strong",B,r(i(n).count),1)]),e("p",$,[t[9]||(t[9]=s("double = ",-1)),e("strong",D,r(i(n).double),1),t[10]||(t[10]=s("（computed）",-1))]),e("div",I,[e("button",{class:"btn btn-primary btn-sm",onClick:t[1]||(t[1]=o=>i(n).increment())},"+1"),e("button",{class:"btn btn-secondary btn-sm",onClick:t[2]||(t[2]=o=>i(n).decrement())},"-1"),e("button",{class:"btn btn-secondary btn-sm",onClick:t[3]||(t[3]=o=>i(n).reset())},"重置")])])])])])):m("",!0),a.value==="share"?(d(),u("div",M,[t[23]||(t[23]=e("div",{class:"lesson-title"},"跨组件共享状态",-1)),t[24]||(t[24]=e("div",{class:"lesson-desc"},[s(" Pinia store 是全局单例，任何组件都可以访问同一份状态。"),e("br"),s(" 对比 React：类似 Zustand 的 useStore()，全局共享。 ")],-1)),e("div",A,[e("div",null,[t[16]||(t[16]=e("div",{class:"editor-label"},"CODE",-1)),x(e("textarea",{class:"code-edit","onUpdate:modelValue":t[4]||(t[4]=o=>b.value=o),rows:"14"},null,512),[[f,b.value]])]),e("div",null,[t[22]||(t[22]=e("div",{class:"editor-label"},"PREVIEW — 两个组件共享同一 store",-1)),e("div",q,[e("div",F,[e("div",O,[t[18]||(t[18]=e("p",{style:{"font-size":"11px",color:"#9ca3af","margin-bottom":"6px"}},"组件 A",-1)),e("p",U,[t[17]||(t[17]=s("count: ",-1)),e("strong",W,r(i(n).count),1)]),e("button",{class:"btn btn-primary btn-sm",onClick:t[5]||(t[5]=o=>i(n).increment())},"+1")]),e("div",j,[t[20]||(t[20]=e("p",{style:{"font-size":"11px",color:"#9ca3af","margin-bottom":"6px"}},"组件 B（同一 store）",-1)),e("p",K,[t[19]||(t[19]=s("count: ",-1)),e("strong",L,r(i(n).count),1)]),e("button",{class:"btn btn-secondary btn-sm",onClick:t[6]||(t[6]=o=>i(n).decrement())},"-1")])]),t[21]||(t[21]=e("p",{style:{"font-size":"12px",color:"#9ca3af","margin-top":"8px"}},"👆 两个组件共享同一个 count，互相影响",-1))])])])])):m("",!0),a.value==="compare"?(d(),u("div",G,[t[28]||(t[28]=e("div",{class:"lesson-title"},"Pinia vs Vuex vs Zustand 对比",-1)),e("div",{style:{display:"grid","grid-template-columns":"1fr 1fr",gap:"12px","margin-top":"12px"}},[e("div",null,[t[25]||(t[25]=e("div",{class:"editor-label",style:{"margin-bottom":"6px"}},"❌ Vuex（繁琐）",-1)),e("pre",{class:"code-block",style:{"font-size":"11px"}},r(H))]),e("div",null,[t[26]||(t[26]=e("div",{class:"editor-label",style:{"margin-bottom":"6px"}},"✅ Pinia（简洁）",-1)),e("pre",{class:"code-block",style:{"font-size":"11px"}},r(J))])]),e("div",{style:{"margin-top":"16px"}},[t[27]||(t[27]=e("div",{class:"editor-label",style:{"margin-bottom":"6px"}},"React Zustand（对比参考）",-1)),e("pre",{class:"code-block",style:{"font-size":"11px"}},r(Q))])])):m("",!0)]))}};export{h as default};
