const Story = require('../models/story');

exports.createStory = async (req, res) => {

try {

const user_id = req.user.id;
const { type, content, text, duration } = req.body;

const story_id = await Story.createStory(
user_id,
type,
content,
text,
duration
);

res.status(201).json({
message: "Story created",
story_id
});

} catch (error) {

res.status(500).json({ message: error.message });

}

};


exports.getStories = async (req, res) => {

try {

const stories = await Story.getActiveStories();

res.json(stories);

} catch (error) {

res.status(500).json({ message: error.message });

}

};


exports.deleteStory = async (req, res) => {

try {

const story_id = req.params.id;
const user_id = req.user.id;

await Story.deleteStory(story_id, user_id);

res.json({
message: "Story deleted"
});

} catch (error) {

res.status(500).json({ message: error.message });

}

};


exports.viewStory = async (req, res) => {

try {

const story_id = req.params.id;
const viewer_id = req.user.id;

await Story.addView(story_id, viewer_id);

res.json({
message: "Story viewed"
});

} catch (error) {

res.status(500).json({ message: error.message });

}

};


exports.getStoryViews = async (req, res) => {

try {

const story_id = req.params.id;

const viewers = await Story.getViews(story_id);

res.json(viewers);

} catch (error) {

res.status(500).json({ message: error.message });

}

};