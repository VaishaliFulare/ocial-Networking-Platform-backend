const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");
const authenticateUser = require("../middleware/auth");


// create post
router.post("/", authenticateUser, postController.createPost);

// get feed
router.get("/", authenticateUser, postController.getFeed);

// get single post
router.get("/:id", authenticateUser, postController.getPostById);

// delete post
router.delete("/:id", authenticateUser, postController.deletePost);

module.exports = router;