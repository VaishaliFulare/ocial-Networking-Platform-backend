const Friendship = require('../models/friendship');

// 1️⃣ Send Friend Request
exports.sendFriendRequest = (req, res) => {
    const requesterId = req.user.id;
    const { receiver_id } = req.body;

    if (!receiver_id) {
        return res.status(400).json({ message: "receiver_id is required" });
    }

    Friendship.createRequest(requesterId, receiver_id, function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Friend request sent successfully"
        });
    });
};



// 2️⃣ Accept Friend Request
exports.acceptFriendRequest = (req, res) => {

    const requestId = req.params.id;

    Friendship.acceptRequest(requestId, function(err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Friend request accepted"
        });

    });

};



// 3️⃣ Reject Friend Request
exports.rejectFriendRequest = (req, res) => {

    const requestId = req.params.id;

    Friendship.rejectRequest(requestId, function(err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Friend request rejected"
        });

    });

};



// 4️⃣ List Friends
exports.listFriends = (req, res) => {

    const userId = req.user.id;

    Friendship.getFriends(userId, function(err, rows) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(rows);

    });

};



// 5️⃣ List Pending Requests
exports.listPendingRequests = (req, res) => {

    const userId = req.user.id;

    Friendship.getPendingRequests(userId, function(err, rows) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(rows);

    });

};