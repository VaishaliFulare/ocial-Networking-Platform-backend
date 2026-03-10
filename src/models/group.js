const db = require('../config/database');

const Group = {

createGroup: (data) => {
    return new Promise((resolve, reject) => {

        const query = `
        INSERT INTO groups 
        (name, description, privacy, category, cover_photo, created_by)
        VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.run(
            query,
            [
                data.name,
                data.description,
                data.privacy,
                data.category,
                data.cover_photo,
                data.created_by
            ],
            function (err) {

                if (err) return reject(err);

                resolve({ id: this.lastID });

            }
        );

    });
},

addMember: (group_id, user_id, role = 'member') => {

    return new Promise((resolve, reject) => {

        const query = `
        INSERT INTO group_members (group_id, user_id, role)
        VALUES (?, ?, ?)
        `;

        db.run(query, [group_id, user_id, role], function (err) {

            if (err) return reject(err);

            resolve({ id: this.lastID });

        });

    });

},

joinGroup: (group_id, user_id) => {

    return new Promise((resolve, reject) => {

        const query = `
        INSERT INTO group_members (group_id, user_id)
        VALUES (?, ?)
        `;

        db.run(query, [group_id, user_id], function (err) {

            if (err) return reject(err);

            resolve({ id: this.lastID });

        });

    });

},

leaveGroup: (group_id, user_id) => {

    return new Promise((resolve, reject) => {

        const query = `
        DELETE FROM group_members
        WHERE group_id = ? AND user_id = ?
        `;

        db.run(query, [group_id, user_id], function (err) {

            if (err) return reject(err);

            resolve();

        });

    });

},

listGroups: () => {

    return new Promise((resolve, reject) => {

        const query = `
        SELECT id, name, description, privacy, category, cover_photo
        FROM groups
        `;

        db.all(query, [], (err, rows) => {

            if (err) return reject(err);

            resolve(rows);

        });

    });

}

};

module.exports = Group;