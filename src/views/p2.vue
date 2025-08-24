<template>
    <div class="container">
        <button @click="$router.back()">上一页</button>
        <div><el-text size="large">p1</el-text></div>
        <div v-if="change">变化了: {{ count }}</div>
        <div v-else>默认值: {{ count }}</div>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
defineOptions({
    name: 'p2'
})

const count = ref('页面2')
const change = ref(false)
onBeforeMount(() => {
})
onMounted(() => {
    console.log('p2 mounted')
    change.value = true
    count.value = Math.random().toFixed(2)
})
watchEffect(() => {
})

</script>
<style scoped>
.container {
    width: 100%;
    height: 100%;
    position: absolute;
    background-color: blueviolet;
}
</style>