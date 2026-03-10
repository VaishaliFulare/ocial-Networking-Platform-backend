const express = require('express');
const router = express.Router();
const friendController = require('../controllers/friendController');
const auth = require('../middleware/auth');

// send request
router.post('/request', auth, friendController.sendFriendRequest);

// accept
router.put('/accept/:id', auth, friendController.acceptFriendRequest);

// reject
router.delete('/reject/:id', auth, friendController.rejectFriendRequest);

// list friends
router.get('/', auth, friendController.listFriends);

// pending requests
router.get('/requests', auth, friendController.listPendingRequests);

module.exports = router;