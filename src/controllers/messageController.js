const Message = require('../models/message');

exports.sendMessage = async (req,res)=>{

try{

const sender = req.user.id;
const receiver = req.params.id;
const {content} = req.body;

let conversation = await Message.getConversationBetweenUsers(sender,receiver);

let conversation_id;

if(!conversation){

conversation_id = await Message.createConversation();

await Message.addParticipant(conversation_id,sender);
await Message.addParticipant(conversation_id,receiver);

}else{

conversation_id = conversation.conversation_id;

}

await Message.sendMessage(conversation_id,sender,content);

res.json({
message:"Message sent successfully"
});

}catch(error){

res.status(500).json({message:error.message});

}

};

exports.getConversationMessages = async (req,res)=>{

try{

const sender = req.user.id;
const receiver = req.params.id;

const conversation = await Message.getConversationBetweenUsers(sender,receiver);

if(!conversation){

return res.json([]);

}

const messages = await Message.getMessages(conversation.conversation_id);

res.json(messages);

}catch(error){

res.status(500).json({message:error.message});

}

};

exports.deleteMessage = async (req, res) => {
  try {

    const userId = req.user.id;
    const messageId = req.params.id;

    const message = await Message.getMessageById(messageId);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    // only sender can delete message
    if (message.sender_id !== userId) {
      return res.status(403).json({ message: "Not authorized to delete this message" });
    }

    await Message.deleteMessage(messageId);

    res.json({
      message: "Message deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};