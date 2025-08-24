<template>
  <router-view v-slot="{ Component }">
    <Transition :name="transitionName">
      <keep-alive :exclude="baseStore.excludeNames">
        <component :is="Component" />
      </keep-alive>
    </Transition>
  </router-view>
</template>

<script setup>
import { useRoute } from 'vue-router'
import routes from './router/routes.js'
import { ref, watch, Transition } from 'vue'
import { useBaseStore } from '@/stores/base.js'

const route = useRoute()
const baseStore = useBaseStore()

const transitionName = ref('go')
watch(() => route.path,
  (to, from) => {
    //底部tab的按钮，跳转是不需要用动画的
    let noAnimation = ['/', '/home', '/slide', '/me', '/attention', '/message', '/publish']
    if (noAnimation.indexOf(from) !== -1 && noAnimation.indexOf(to) !== -1) {
      return transitionName.value = ''
    }
    const toDepth = routes.findIndex((v) => v.path === to)
    const fromDepth = routes.findIndex((v) => v.path === from)
    transitionName.value = toDepth > fromDepth ? 'go' : 'back'
  })
</script>

<style scoped>
.go-enter-to,
.go-leave-from {
  transform: translate3d(0, 0, 0);
}

.go-enter-active,
.go-leave-active {
  transition: all 0.3s;
}

.go-leave-to {
  transform: translate3d(-100%, 0, 0);
}

.go-enter-from {
  transform: translate3d(100%, 0, 0);
}


.back-enter-to,
.back-enter-from {
  transform: translate3d(0, 0, 0);
}

.back-enter-active,
.back-leave-active {
  transition: all 0.3s;
}

.back-enter-from {
  transform: translate3d(-100%, 0, 0);
}

.back-leave-to {
  transform: translate3d(100%, 0, 0);
}
</style>
