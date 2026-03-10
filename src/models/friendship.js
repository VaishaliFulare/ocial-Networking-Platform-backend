const db = require('../config/database');

// send request
exports.createRequest = (requesterId, receiverId, callback) => {
    const query = `
        INSERT INTO friendships (requester_id, receiver_id, status)
        VALUES (?, ?, 'pending')
    `;
    db.run(query, [requesterId, receiverId], callback);
};

// accept request
exports.acceptRequest = (id, callback) => {
    const query = `
        UPDATE friendships
        SET status = 'accepted'
        WHERE id = ?
    `;
    db.run(query, [id], callback);
};

// reject request
exports.rejectRequest = (id, callback) => {
    const query = `
        DELETE FROM friendships
        WHERE id = ?
    `;
    db.run(query, [id], callback);
};

// list friends
exports.getFriends = (userId, callback) => {
    const query = `
        SELECT users.id, users.first_name, users.last_name
        FROM friendships
        JOIN users
        ON users.id = friendships.receiver_id OR users.id = friendships.requester_id
        WHERE (friendships.requester_id = ? OR friendships.receiver_id = ?)
        AND friendships.status = 'accepted'
        AND users.id != ?
    `;
    db.all(query, [userId, userId, userId], callback);
};

// pending requests
exports.getPendingRequests = (userId, callback) => {
    const query = `
        SELECT friendships.id, users.first_name, users.last_name
        FROM friendships
        JOIN users ON users.id = friendships.requester_id
        WHERE friendships.receiver_id = ?
        AND friendships.status = 'pending'
    `;
    db.all(query, [userId], callback);
};