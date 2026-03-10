const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authenticateUser = require("../middleware/auth");


// REGISTER
router.post("/register", authController.register);

// LOGIN
router.post("/login", authController.login);


// PROTECTED ROUTE TEST
router.get("/profile", authenticateUser, (req, res) => {

  res.json({
    message: "Protected route",
    user: req.user
  });

});

module.exports = router;