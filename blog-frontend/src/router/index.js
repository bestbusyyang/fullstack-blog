// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Login from '../views/Login.vue';
import Post from '../views/Post.vue'; // 必须正确导入 Post 组件

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/post', component: Post } // 新增这一行，匹配 /post 路径
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

// 路由守卫（可选，控制 /post 必须登录）
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  if (to.path === '/post' && !token) {
    next('/login'); // 未登录跳登录页
  } else {
    next();
  }
});

export default router;