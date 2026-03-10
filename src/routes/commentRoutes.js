const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const authMiddleware = require('../middleware/auth');

// Add comment
router.post('/', authMiddleware, commentController.addComment);

// Get comments for post
router.get('/:postId', authMiddleware, commentController.getPostComments);

// Delete comment
router.delete('/:id', authMiddleware, commentController.deleteComment);

module.exports = router;