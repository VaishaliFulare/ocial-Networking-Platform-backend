const db = require('../config/database');

const Message = {

createConversation: () => {
return new Promise((resolve,reject)=>{

const query = `INSERT INTO conversations DEFAULT VALUES`;

db.run(query,function(err){

if(err) return reject(err);

resolve(this.lastID);

});

});
},

addParticipant: (conversation_id,user_id)=>{
return new Promise((resolve,reject)=>{

const query = `
INSERT INTO conversation_participants (conversation_id,user_id)
VALUES (?,?)
`;

db.run(query,[conversation_id,user_id],function(err){

if(err) return reject(err);

resolve();

});

});
},

sendMessage: (conversation_id,sender_id,content)=>{
return new Promise((resolve,reject)=>{

const query = `
INSERT INTO messages (conversation_id,sender_id,content)
VALUES (?,?,?)
`;

db.run(query,[conversation_id,sender_id,content],function(err){

if(err) return reject(err);

resolve(this.lastID);

});

});
},

getConversationBetweenUsers: (user1,user2)=>{

return new Promise((resolve,reject)=>{

const query = `
SELECT cp1.conversation_id
FROM conversation_participants cp1
JOIN conversation_participants cp2
ON cp1.conversation_id = cp2.conversation_id
WHERE cp1.user_id=? AND cp2.user_id=?
`;

db.get(query,[user1,user2],(err,row)=>{

if(err) return reject(err);

resolve(row);

});

});
},

getMessages: (conversation_id)=>{

return new Promise((resolve,reject)=>{

const query = `
SELECT m.id,m.content,m.created_at,u.first_name,u.last_name
FROM messages m
JOIN users u ON m.sender_id=u.id
WHERE m.conversation_id=?
ORDER BY m.created_at ASC
`;

db.all(query,[conversation_id],(err,rows)=>{

if(err) return reject(err);

resolve(rows);

});

});
},

// 🔹 Get message by ID
getMessageById: (message_id)=>{
return new Promise((resolve,reject)=>{

const query = `SELECT * FROM messages WHERE id=?`;

db.get(query,[message_id],(err,row)=>{

if(err) return reject(err);

resolve(row);

});

});
},

// 🔹 Delete message
deleteMessage: (message_id)=>{
return new Promise((resolve,reject)=>{

const query = `DELETE FROM messages WHERE id=?`;

db.run(query,[message_id],function(err){

if(err) return reject(err);

resolve();

});

});
}

};

module.exports = Message;