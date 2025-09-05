<template>
  <div class="login">
    <h2>登录</h2>
    <div class="form-group">
      <label>用户名</label>
      <input v-model="username" type="text" placeholder="请输入用户名" />
    </div>
    <div class="form-group">
      <label>密码</label>
      <input v-model="password" type="password" placeholder="请输入密码" />
    </div>
    <div class="btn-group">
      <button @click="login" class="login-btn">登录</button>
      <!-- 可选：临时添加注册功能，实际项目可单独做注册页 -->
      <button @click="register" class="register-btn">注册</button>
    </div>
    <p class="error" v-if="errorMsg">{{ errorMsg }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const username = ref('');
const password = ref('');
const errorMsg = ref('');

// 登录逻辑
const login = async () => {
  if (!username.value || !password.value) {
    errorMsg.value = '用户名和密码不能为空';
    return;
  }
  try {
    const res = await axios.post('http://localhost:5000/api/login', {
      username: username.value,
      password: password.value,
    });
    // 登录成功，存储token和用户名到localStorage
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('username', res.data.username);
    router.push('/'); // 跳转到首页
  } catch (err) {
    errorMsg.value = err.response.data.message || '登录失败，请检查账号密码';
  }
};

// 临时注册功能（实际项目可单独做注册页）
const register = async () => {
  if (!username.value || !password.value) {
    errorMsg.value = '用户名和密码不能为空';
    return;
  }
  try {
    await axios.post('http://localhost:5000/api/register', {
      username: username.value,
      password: password.value,
    });
    errorMsg.value = '注册成功！请登录';
  } catch (err) {
    errorMsg.value = err.response.data.message || '注册失败，用户名可能已存在';
  }
};
</script>

<style scoped>
.login {
  max-width: 400px;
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
.form-group input {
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
.login-btn {
  flex: 1;
  padding: 12px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.register-btn {
  flex: 1;
  padding: 12px;
  background: #9b59b6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.error {
  color: #e74c3c;
  text-align: center;
  margin-top: 15px;
}
</style>