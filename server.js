const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const POSTS_FILE = path.join(DATA_DIR, 'posts.json');
const COMMENTS_FILE = path.join(DATA_DIR, 'comments.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Helper functions to read/write JSON files
function readJSON(filePath) {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
}

function writeJSON(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

// POST /api/register
app.post('/api/register', async (req, res) => {
  const { email, password, username } = req.body;
  if (!email || !password || !username) {
    return res.status(400).json({ error: 'Email, password, and username are required' });
  }
  const users = readJSON(USERS_FILE);
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    email,
    username,
    password: hashedPassword,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  writeJSON(USERS_FILE, users);
  res.status(201).json({ id: newUser.id, email: newUser.email, username: newUser.username });
});

// POST /api/login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const users = readJSON(USERS_FILE);
  const user = users.find(u => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  const token = jwt.sign({ id: user.id, email: user.email, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token });
});

// GET /api/me
app.get('/api/me', authenticateToken, (req, res) => {
  res.json({ id: req.user.id, email: req.user.email, username: req.user.username });
});

// GET /api/posts - list all posts
app.get('/api/posts', (req, res) => {
  const posts = readJSON(POSTS_FILE);
  res.json(posts);
});

// POST /api/posts - create new post
app.post('/api/posts', (req, res) => {
  const posts = readJSON(POSTS_FILE);
  const newPost = {
    id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
    title: req.body.title,
    content: req.body.content,
    author: req.body.author || 'anonymous',
    createdAt: new Date().toISOString()
  };
  posts.push(newPost);
  writeJSON(POSTS_FILE, posts);
  res.status(201).json(newPost);
});

// GET /api/posts/:id - get post with comments
app.get('/api/posts/:id', (req, res) => {
  const posts = readJSON(POSTS_FILE);
  const comments = readJSON(COMMENTS_FILE);
  
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  
  const postComments = comments.filter(c => c.postId === postId);
  res.json({ ...post, comments: postComments });
});

// POST /api/comments - add comment to a post
app.post('/api/comments', (req, res) => {
  const comments = readJSON(COMMENTS_FILE);
  const newComment = {
    id: comments.length > 0 ? Math.max(...comments.map(c => c.id)) + 1 : 1,
    postId: req.body.postId,
    content: req.body.content,
    author: req.body.author || 'anonymous',
    createdAt: new Date().toISOString()
  };
  comments.push(newComment);
  writeJSON(COMMENTS_FILE, comments);
  res.status(201).json(newComment);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Forum API running on port ${PORT}`);
});