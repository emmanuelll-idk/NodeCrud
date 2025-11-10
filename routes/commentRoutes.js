const express = require('express');
const router = express.Router();
const controller = require('../controllers/commentController');

router.post('/', controller.create);
router.get('/post/:postId', controller.findByPost);
router.delete('/:id', controller.remove);

module.exports = router;