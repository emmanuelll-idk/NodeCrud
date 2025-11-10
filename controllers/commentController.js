const Comment = require('../models/Comment');
const Post = require('../models/Post');
const User = require('../models/User');

exports.create = async (req, res) => {
  try {
    const { content, userId, postId } = req.body;
    const post = await Post.findByPk(postId);
    const user = await User.findByPk(userId);
    if (!post) return res.status(400).json({ error: 'Invalid postId' });
    if (!user) return res.status(400).json({ error: 'Invalid userId' });
    const comment = await Comment.create({ content, userId, postId });
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.findByPost = async (req, res) => {
  const comments = await Comment.findAll({ where: { postId: req.params.postId }, include: [{ model: User, as: 'author', attributes: ['id','name'] }] });
  res.json(comments);
};

exports.remove = async (req, res) => {
  const comment = await Comment.findByPk(req.params.id);
  if (!comment) return res.status(404).json({ error: 'Comment not found' });
  await comment.destroy();
  res.json({ message: 'Comment deleted' });
};
