const Notification = require('../models/notification');

exports.getNotifications = async (req,res)=>{

try{

const user_id = req.user.id;

const notifications = await Notification.getNotifications(user_id);

res.json(notifications);


}catch(error){

res.status(500).json({message:error.message});

}

};
exports.createNotification = async (req, res) => {

try {

const { user_id, actor_id, type, message, action_url } = req.body;

const id = await Notification.createNotification(
user_id,
actor_id,
type,
message,
action_url
);

res.status(201).json({
message: "Notification created",
notification_id: id
});

} catch (error) {

res.status(500).json({ message: error.message });

}

};

exports.markAsRead = async (req,res)=>{

try{

const notification_id = req.params.id;
const user_id = req.user.id;

await Notification.markAsRead(notification_id,user_id);

res.json({
message:"Notification marked as read"
});

}catch(error){

res.status(500).json({message:error.message});

}

};