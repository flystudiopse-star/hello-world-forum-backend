const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const POSTS_FILE = path.join(DATA_DIR, 'posts.json');
const COMMENTS_FILE = path.join(DATA_DIR, 'comments.json');

// Helper functions to read/write JSON files
function readJSON(filePath) {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
}

function writeJSON(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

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