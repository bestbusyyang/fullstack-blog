<template>
  <div class="home">
    <header>
      <h1>我的全栈博客</h1>
      <div class="header-buttons">
        <!-- 登录后显示“发布文章”按钮，未登录显示“登录” -->
        <router-link to="/post" v-if="isLogin">发布文章</router-link>
        <router-link to="/login" v-else>登录</router-link>
        <button @click="logout" v-if="isLogin">退出</button>
      </div>
    </header>

    <!-- 文章列表 -->
    <div class="posts">
      <div class="post-card" v-for="post in posts" :key="post._id">
        <h3>{{ post.title }}</h3>
        <p class="post-content">{{ post.content }}</p>
        <p class="post-meta">作者：{{ post.author }} | 发布时间：{{ formatDate(post.date) }}</p>
      </div>
      <p v-if="posts.length === 0" class="no-post">暂无文章，快去发布第一篇吧～</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, getCurrentInstance } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const posts = ref([]); // 存储文章列表

// 检查是否登录（从localStorage读取token）
const isLogin = computed(() => !!localStorage.getItem('token'));

// 格式化时间（将ISO日期转为“年-月-日”）
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
};

// 退出登录（清除localStorage）
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  router.push('/');
};

// 页面加载时，获取文章列表
onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/posts'); // 调用后端接口
    posts.value = res.data; // 将后端返回的文章数据存入posts
  } catch (err) {
    console.error('获取文章失败：', err);
    alert('获取文章列表失败，请检查后端服务是否启动');
  }
});
</script>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}
.header-buttons a,
.header-buttons button {
  margin-left: 15px;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
}
.header-buttons a {
  background: #3498db;
  color: white;
}
.header-buttons button {
  background: #e74c3c;
  color: white;
  border: none;
}
.posts {
  display: grid;
  gap: 20px;
}
.post-card {
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}
.post-card:hover {
  transform: translateY(-5px);
}
.post-content {
  line-height: 1.6;
  margin: 10px 0;
  color: #333;
}
.post-meta {
  color: #666;
  font-size: 14px;
}
.no-post {
  text-align: center;
  color: #999;
  margin-top: 50px;
}
</style>