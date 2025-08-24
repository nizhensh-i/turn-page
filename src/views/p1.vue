<template>
    <div class="container">
        <button @click="$router.push('/p2')">下一页</button>

        <div><el-text size="large">p1</el-text></div>
        <div v-if="change">变化了: {{ count }}</div>
        <div v-else>默认值: {{ count }}</div>
        <el-button @click="toggleTheme">深色模式</el-button>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
import { useDark, useToggle } from '@vueuse/core'

defineOptions({
    name: 'p1'
})

const count = ref('页面1')
const change = ref(false)


const isDark = useDark()
const toggleDark = useToggle(isDark);

const toggleTheme = (event) => {
    const x = event.clientX;
    const y = event.clientY;
    const endRadius = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y)
    );

    // 兼容性处理
    if (!document.startViewTransition) {
        toggleDark();
        return;
    }
    const transition = document.startViewTransition(async () => {
        toggleDark();
    });

    transition.ready.then(() => {
        const clipPath = [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
        ];
        console.log(isDark.value);
        document.documentElement.animate(
            {
                clipPath: isDark.value ? [...clipPath].reverse() : clipPath,
            },
            {
                duration: 400,
                easing: "ease-in",
                pseudoElement: isDark.value
                    ? "::view-transition-old(root)"
                    : "::view-transition-new(root)",
            }
        );
    });
};

onBeforeMount(() => {
})
onMounted(() => {
    console.log('p1 mounted')
    change.value = true
    count.value = Math.random().toFixed(2)
})
</script>


<style scoped>
.container {
    width: 100%;
    height: 100%;
    position: absolute;
}

h2 {
    color: black
}
</style>