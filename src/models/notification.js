const db = require('../config/database');

const Notification = {

createNotification: (user_id, actor_id, type, message, action_url) => {

return new Promise((resolve,reject)=>{

const query = `
INSERT INTO notifications (user_id,actor_id,type,message,action_url)
VALUES (?,?,?,?,?)
`;

db.run(query,[user_id,actor_id,type,message,action_url],function(err){

if(err) return reject(err);

resolve(this.lastID);

});

});

},

getNotifications: (user_id)=>{

return new Promise((resolve,reject)=>{

const query = `
SELECT * FROM notifications
WHERE user_id=?
ORDER BY created_at DESC
`;

db.all(query,[user_id],(err,rows)=>{

if(err) return reject(err);

resolve(rows);

});

});

},

markAsRead: (id,user_id)=>{

return new Promise((resolve,reject)=>{

const query = `
UPDATE notifications
SET is_read=1
WHERE id=? AND user_id=?
`;

db.run(query,[id,user_id],function(err){

if(err) return reject(err);

resolve();

});

});

}

};

module.exports = Notification;