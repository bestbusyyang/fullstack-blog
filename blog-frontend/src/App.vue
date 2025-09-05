<template>
  <div id="app">
    <!-- 路由出口：所有页面通过路由切换时，会在这里渲染 -->
    <router-view />
  </div>
</template>

<script setup>
// 无需额外逻辑，仅作为路由出口
</script>

<style scoped>
/* 全局基础样式 */
#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
</style>