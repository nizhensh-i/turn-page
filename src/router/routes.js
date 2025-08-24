
const routes = [
    //每个路由映射一个组件
    { path: '/p1',name:'p1',  component: () => import('@/views/p1.vue') },
    { path: '/p2',name:'p2',component: () => import('@/views/p2.vue') },
]

export default routes