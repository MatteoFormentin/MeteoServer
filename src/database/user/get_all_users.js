const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.getAllUsers = async function () {
    const query = "SELECT Id, Email, Name, Admin FROM User";
    const users = [];
    try {
        const res = await database.asynchQuery(query);
        for (const row of res) {
            users.push({
                id: row.Id,
                email: row.Email,
                name: row.Name,
                admin: row.Admin
            });
        }
    } catch (err) {
        logger.error("DATABASE: Error getting all users");
        throw err;
    }
    return users;
};
