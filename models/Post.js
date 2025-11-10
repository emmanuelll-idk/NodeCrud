const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const User = require('./User');


const Post = sequelize.define('Post', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false }
}, {
  tableName: 'posts',
  timestamps: true
});

Post.belongsTo(User, { foreignKey: 'userId', as: 'author' });
User.hasMany(Post, { foreignKey: 'userId', as: 'posts' });

module.exports = Post;
