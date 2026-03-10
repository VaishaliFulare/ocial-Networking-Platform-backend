const db = require("../database/db");


// CREATE POST
exports.createPost = (req, res) => {

  const userId = req.user.id;
  const { content, privacy, location, feeling } = req.body;

  const query = `
    INSERT INTO posts (user_id, content, privacy, location, feeling)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [userId, content, privacy || "public", location, feeling],
    function (err) {

      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: "Post created successfully",
        postId: this.lastID
      });

    }
  );
};


// GET ALL POSTS (FEED)
exports.getFeed = (req, res) => {

  const query = `
    SELECT posts.*, users.first_name, users.last_name
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
  `;

  db.all(query, [], (err, rows) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);

  });

};


// GET SINGLE POST
exports.getPostById = (req, res) => {

  const postId = req.params.id;

  const query = `
    SELECT posts.*, users.first_name, users.last_name
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.id = ?
  `;

  db.get(query, [postId], (err, row) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!row) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(row);

  });

};


// DELETE POST
exports.deletePost = (req, res) => {

  const postId = req.params.id;
  const userId = req.user.id;

  const query = `
    DELETE FROM posts
    WHERE id = ? AND user_id = ?
  `;

  db.run(query, [postId, userId], function (err) {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(403).json({ message: "Not allowed" });
    }

    res.json({
      message: "Post deleted"
    });

  });

};