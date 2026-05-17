import { createRouter, createWebHistory } from 'vue-router'

// 路由懒加载 - 类比 React.lazy()
const routes = [
  { path: '/', component: () => import('../views/BlogList.vue') },
  { path: '/blog/:id', component: () => import('../views/BlogDetail.vue') },
  {
    path: '/vue-tutorial',
    component: () => import('../views/VueTutorial.vue'),
    children: [
      { path: '', redirect: '/vue-tutorial/reactivity' },
      { path: 'reactivity', component: () => import('../views/vue/Reactivity.vue') },
      { path: 'lifecycle', component: () => import('../views/vue/Lifecycle.vue') },
      { path: 'template', component: () => import('../views/vue/Template.vue') },
      { path: 'components', component: () => import('../views/vue/Components.vue') },
      { path: 'pinia', component: () => import('../views/vue/PiniaDemo.vue') },
    ]
  },
  {
    path: '/node-tutorial',
    component: () => import('../views/NodeTutorial.vue'),
    children: [
      { path: '', redirect: '/node-tutorial/modules' },
      { path: 'modules', component: () => import('../views/node/Modules.vue') },
      { path: 'eventloop', component: () => import('../views/node/EventLoop.vue') },
      { path: 'middleware', component: () => import('../views/node/Middleware.vue') },
      { path: 'restapi', component: () => import('../views/node/RestAPI.vue') },
    ]
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
