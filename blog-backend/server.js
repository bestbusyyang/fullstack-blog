// server.js
require('dotenv').config(); // 加载.env配置
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();

// 中间件：允许跨域 + 解析JSON请求
app.use(cors());
app.use(express.json());

// 1. 连接MongoDB数据库
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB 连接成功'))
  .catch(err => console.error('❌ MongoDB 连接失败：', err));

// 2. 定义数据模型（数据库表结构）
// —— 用户模型（存登录信息）
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true }, // 用户名唯一
  password: { type: String, required: true } // 密码（后续会加密）
});
const User = mongoose.model('User', UserSchema);

// —— 文章模型（存文章内容）
const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now }, // 自动填充当前时间
  author: { type: String, required: true } // 关联作者用户名
});
const Post = mongoose.model('Post', PostSchema);

// 3. 接口1：用户注册
app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    // 密码加密（防止明文存储）
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // 存入数据库
    await User.create({ username, password: hashedPassword });
    res.status(201).json({ message: '注册成功！可以登录了' });
  } catch (err) {
    res.status(400).json({ message: '注册失败：用户名已存在' });
  }
});

// 接口2：用户登录（生成JWT令牌）
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    // 检查用户是否存在
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: '用户名或密码错误' });
    // 验证密码是否匹配
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: '用户名或密码错误' });
    // 生成JWT令牌（有效期1小时）
    const token = jwt.sign({ username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: '登录成功！', token, username: user.username });
  } catch (err) {
    res.status(500).json({ message: '服务器错误，请稍后再试' });
  }
});

// 接口3：发布文章（需要登录验证）
app.post('/api/posts', async (req, res) => {
  try {
    // 从请求头获取JWT令牌
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: '请先登录' });
    // 验证令牌有效性
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // 获取文章标题和内容
    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ message: '标题和内容不能为空' });
    // 存入数据库（关联作者）
    await Post.create({ title, content, author: decoded.username });
    res.status(201).json({ message: '文章发布成功！' });
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      res.status(401).json({ message: '登录已失效，请重新登录' });
    } else {
      res.status(400).json({ message: '发布失败，请检查内容' });
    }
  }
});

// 接口4：获取文章列表（公开接口）
app.get('/api/posts', async (req, res) => {
  try {
    // 查询所有文章，按发布时间倒序
    const posts = await Post.find().sort({ date: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: '获取文章失败' });
  }
});

// 4. 启动后端服务
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 后端服务启动成功！地址：http://localhost:${PORT}`);
});