// src/main.js
import { createApp } from 'vue'; // 只导入一次，避免重复声明（之前的错误已修复）
import App from './App.vue';
import router from './router'; // 导入上面配置的路由实例
import axios from 'axios';

// 1. 创建应用实例
const app = createApp(App);

// 2. 挂载路由（关键：必须调用 app.use(router)，否则路由不生效）
app.use(router);

// （可选）如果需要全局使用axios，可以挂载到app.config.globalProperties
app.config.globalProperties.$axios = axios;

// 3. 挂载应用到HTML的#app元素（关键：没这步应用不会渲染到页面）
app.mount('#app');