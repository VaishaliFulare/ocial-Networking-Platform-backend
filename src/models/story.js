const db = require('../config/database');

const Story = {

createStory: (user_id, type, content, text, duration) => {

return new Promise((resolve, reject) => {

const query = `
INSERT INTO stories 
(user_id, type, content, text, duration, expires_at)
VALUES (?, ?, ?, ?, ?, datetime('now', '+' || ? || ' seconds'))
`;

db.run(query, [user_id, type, content, text, duration, duration], function(err) {

if (err) return reject(err);

resolve(this.lastID);

});

});

},

getActiveStories: () => {

return new Promise((resolve, reject) => {

const query = `
SELECT * FROM stories
WHERE expires_at > CURRENT_TIMESTAMP
ORDER BY created_at DESC
`;

db.all(query, [], (err, rows) => {

if (err) return reject(err);

resolve(rows);

});

});

},

deleteStory: (story_id, user_id) => {

return new Promise((resolve, reject) => {

const query = `
DELETE FROM stories
WHERE id=? AND user_id=?
`;

db.run(query, [story_id, user_id], function(err){

if(err) return reject(err);

resolve();

});

});

},

addView: (story_id, viewer_id) => {

return new Promise((resolve, reject) => {

const query = `
INSERT INTO story_views (story_id, viewer_id)
VALUES (?, ?)
`;

db.run(query, [story_id, viewer_id], function(err){

if(err) return reject(err);

resolve();

});

});

},

getViews: (story_id) => {

return new Promise((resolve, reject) => {

const query = `
SELECT users.id, users.first_name, users.last_name, story_views.viewed_at
FROM story_views
JOIN users ON users.id = story_views.viewer_id
WHERE story_views.story_id = ?
`;

db.all(query, [story_id], (err, rows) => {

if(err) return reject(err);

resolve(rows);

});

});

}

};

module.exports = Story;