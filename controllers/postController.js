const Post = require('../models/Post');
const User = require('../models/User');

exports.create = async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    const author = await User.findByPk(userId);
    if (!author) return res.status(400).json({ error: 'Invalid userId' });
    const post = await Post.create({ title, content, userId });
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.findAll = async (req, res) => {
  const posts = await Post.findAll({ include: [{ model: User, as: 'author', attributes: ['id','name','email'] }] });
  res.json(posts);
};

exports.findOne = async (req, res) => {
  const post = await Post.findByPk(req.params.id, { include: [{ model: User, as: 'author', attributes: ['id','name'] }] });
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
};

exports.update = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  await post.update(req.body);
  res.json(post);
};

exports.remove = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  await post.destroy();
  res.json({ message: 'Post deleted' });
};
