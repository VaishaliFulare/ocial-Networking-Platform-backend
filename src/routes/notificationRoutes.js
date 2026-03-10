const express = require('express');
const router = express.Router();

const notificationController = require('../controllers/notificationController');
const auth = require('../middleware/auth');
router.post('/', notificationController.createNotification);
router.get('/',auth,notificationController.getNotifications);

router.put('/read/:id',auth,notificationController.markAsRead);

module.exports = router;