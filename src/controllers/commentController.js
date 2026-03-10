// const db = require('../config/database');
// src/controllers/commentController.js
const db = require("../config/database"); // no { } brackets

// Add Comment
exports.addComment = (req, res) => {
    const { post_id, parent_comment_id, content } = req.body;
    const user_id = req.user.id;

    const query = `
        INSERT INTO comments (post_id, user_id, parent_comment_id, content)
        VALUES (?, ?, ?, ?)
    `;

    db.run(query, [post_id, user_id, parent_comment_id || null, content], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Comment added successfully",
            commentId: this.lastID
        });
    });
};

// Get Comments For Post
exports.getPostComments = (req, res) => {
    const postId = req.params.postId;

    const query = `
        SELECT comments.*, users.first_name, users.last_name
        FROM comments
        JOIN users ON comments.user_id = users.id
        WHERE post_id = ?
        ORDER BY created_at ASC
    `;

    db.all(query, [postId], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(rows);
    });
};

// Delete Comment
exports.deleteComment = (req, res) => {
    const commentId = req.params.id;
    const user_id = req.user.id;

    const query = `
        DELETE FROM comments
        WHERE id = ? AND user_id = ?
    `;

    db.run(query, [commentId, user_id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({ message: "Comment not found or unauthorized" });
        }

        res.json({ message: "Comment deleted successfully" });
    });
};