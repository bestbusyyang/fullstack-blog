<template>
  <div class="post-page">
    <h2>发布新文章</h2>
    <div class="form-group">
      <label>文章标题</label>
      <input v-model="title" type="text" placeholder="请输入标题" />
    </div>
    <div class="form-group">
      <label>文章内容</label>
      <textarea v-model="content" rows="10" placeholder="请输入内容"></textarea>
    </div>
    <div class="btn-group">
      <button @click="publish" class="submit">发布</button>
      <router-link to="/" class="cancel">取消</router-link>
    </div>
    <p class="success" v-if="successMsg">{{ successMsg }}</p>
    <p class="error" v-if="errorMsg">{{ errorMsg }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const title = ref('');
const content = ref('');
const successMsg = ref('');
const errorMsg = ref('');

// 发布文章逻辑
const publish = async () => {
  if (!title.value || !content.value) {
    errorMsg.value = '标题和内容不能为空';
    return;
  }
  try {
    // 从localStorage获取token，用于身份验证
    const token = localStorage.getItem('token');
    await axios.post(
      'http://localhost:5000/api/posts',
      { title: title.value, content: content.value },
      { headers: { Authorization: `Bearer ${token}` } } // 携带token请求
    );
    successMsg.value = '发布成功！3秒后返回首页...';
    errorMsg.value = '';
    // 3秒后自动跳回首页
    setTimeout(() => {
      router.push('/');
    }, 3000);
  } catch (err) {
    errorMsg.value = err.response.data.message || '发布失败，请检查登录状态';
    successMsg.value = '';
  }
};
</script>

<style scoped>
.post-page {
  max-width: 600px;
  margin: 50px auto;
  padding: 30px;
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}
.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}
.btn-group {
  display: flex;
  gap: 15px;
}
.submit {
  flex: 1;
  padding: 12px;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.cancel {
  flex: 1;
  padding: 12px;
  background: #95a5a6;
  color: white;
  text-align: center;
  border-radius: 4px;
  text-decoration: none;
}
.success {
  color: #2ecc71;
  text-align: center;
  margin-top: 15px;
}
.error {
  color: #e74c3c;
  text-align: center;
  margin-top: 15px;
}
</style>