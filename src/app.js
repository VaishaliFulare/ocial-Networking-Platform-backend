const express = require("express");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const db = require("./database/db");

const app = express();
app.use(express.json());


// execute schema
const initializeDatabase = () => {
  const schemaPath = path.join(__dirname, "schema.sql");

  fs.readFile(schemaPath, "utf8", (err, sql) => {
    if (err) {
      console.log("Error reading schema file:", err);
      return;
    }

    db.exec(sql, (err) => {
      if (err) {
        console.log("Error executing schema:", err);
      } else {
        console.log("Database schema created successfully");
      }
    });
  });
};

initializeDatabase();

// routes
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require('./routes/commentRoutes');
const friendRoutes = require('./routes/friendRoutes');
const groupRoutes = require('./routes/groupRoutes');
const messageRoutes = require('./routes/messageRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const storyRoutes = require('./routes/storyRoutes');


app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/friends', friendRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/messages',messageRoutes);
app.use('/api/notifications',notificationRoutes);
app.use('/api/stories', storyRoutes);

// test route
app.get("/", (req, res) => {
  res.json({
    message: "Social Network Backend API Running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});