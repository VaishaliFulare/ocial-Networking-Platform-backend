const Group = require('../models/group');

exports.createGroup = async (req, res) => {
    try {

        const data = {
            name: req.body.name,
            description: req.body.description,
            privacy: req.body.privacy,
            category: req.body.category,
            cover_photo: req.body.cover_photo,
            created_by: req.user.id
        };

        const result = await Group.createGroup(data);

        // creator becomes admin automatically
        await Group.addMember(result.id, req.user.id, 'admin');

        res.json({
            message: "Group created successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.joinGroup = async (req, res) => {
    try {

        const group_id = req.params.id;
        const user_id = req.user.id;

        await Group.joinGroup(group_id, user_id);

        res.json({
            message: "Joined group successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.leaveGroup = async (req, res) => {
    try {

        const group_id = req.params.id;
        const user_id = req.user.id;

        await Group.leaveGroup(group_id, user_id);

        res.json({
            message: "Left group successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.listGroups = async (req, res) => {
    try {

        const groups = await Group.listGroups();

        res.json(groups);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addMember = async (req, res) => {
    try {

        const { group_id, user_id } = req.body;

        await Group.addMember(group_id, user_id);

        res.json({
            message: "Member added successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};