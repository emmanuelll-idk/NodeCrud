const express = require('express');
const sequelize = require('./models/db');

const app = express();

require('./models/User');
require('./models/Post');
require('./models/Comment');

app.use(express.static('public'));

const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);

sequelize.sync({ alter: true }).then(() => { //migrate
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('DB connection error', err);
});
