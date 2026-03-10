const express = require('express');
const router = express.Router();

const groupController = require('../controllers/groupController');
const auth = require('../middleware/auth');

router.post('/', auth, groupController.createGroup);

router.get('/', auth, groupController.listGroups);

router.post('/join/:id', auth, groupController.joinGroup);

router.delete('/leave/:id', auth, groupController.leaveGroup);

router.post('/add-member', auth, groupController.addMember);

module.exports = router;