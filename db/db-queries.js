const pool = require("./pool");

async function getEmail(email) {
    const { rows } = await pool.query(
        `
        SELECT email
        FROM users
        WHERE email = $1
        `,
        [email]
    );
    return rows;
}

async function getUserByEmail(email) {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM users
        WHERE email = $1
        `,
        [email]
    )
    return rows[0];
}

async function getUserById(userId) {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM users
        WHERE id = $1
        `,
        [userId]
    )
    return rows[0];
}

async function getMembershipByType(type) {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM memberships
        WHERE type = $1
        `,
        [type]
    );
    return rows[0];
}

async function addUser(params, hashPassword, salt) {
    await pool.query(
        `
        INSERT INTO users (email, first_name, last_name, password, salt, members_id)
        VALUES ($1, $2, $3, $4, $5, (
        SELECT id
        FROM memberships
        WHERE type = 'Basic'
        ))
        `,
        [params['email'], params['first-name'], params['last-name'], hashPassword, salt,]
    )
    
}

async function updateUserToPremium(userId) {
    await pool.query(
        `
        UPDATE users
        SET members_id = (SELECT id FROM memberships WHERE type = 'Premium')
        WHERE id = $1
        `,
        [userId]
    )
}

async function addMessage(userId, messageData, time) {
    await pool.query(
        `
        INSERT INTO messages (user_id, title, text, time)
        VALUES ($1, $2, $3, $4)
        `,
        [userId, messageData.title, messageData.message, time]
    )
}

async function getMessages() {
    const { rows } = await pool.query(
        `
        SELECT m.id, m.title, m.time, m.text, user_id, u.first_name, u.last_name
        FROM messages m
        JOIN users u ON m.user_id = u.id
        ORDER BY time ASC
        `
    )
    return rows;
}

async function updateUserToAdmin(userId) {
    await pool.query(
      `
      UPDATE users
      SET members_id = (SELECT id FROM memberships WHERE type = 'Admin')
      WHERE id = $1
      `,
      [userId]
    );
}

async function getAllUserDataById(userId) {
    const { rows } = await pool.query(
        `
        SELECT *, u.id AS id 
        FROM users u
        JOIN memberships m ON m.id = u.members_id
        WHERE u.id = $1
        `,
        [userId]
    )
    return rows[0];
}

async function deleteMessage(messageId) {
    await pool.query(
        `
        DELETE FROM messages
        WHERE id = $1
        `,
        [messageId]
    )
}

module.exports = {
    getEmail,
    getMembershipByType,
    addUser,
    getUserByEmail,
    getUserById,
    updateUserToPremium,
    addMessage,
    getMessages,
    updateUserToAdmin,
    getAllUserDataById,
    deleteMessage
}