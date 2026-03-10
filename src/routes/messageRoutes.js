const express = require('express');
const router = express.Router();

const messageController = require('../controllers/messageController');
const auth = require('../middleware/auth');

router.post('/send/:id',auth,messageController.sendMessage);

router.get('/conversation/:id',auth,messageController.getConversationMessages);

module.exports = router;