const express = require('express');
const router = express.Router();

const storyController = require('../controllers/storyController');
const auth = require('../middleware/auth');

router.post('/', auth, storyController.createStory);

router.get('/', auth, storyController.getStories);

router.delete('/:id', auth, storyController.deleteStory);

router.post('/:id/view', auth, storyController.viewStory);

router.get('/:id/views', auth, storyController.getStoryViews);

module.exports = router;