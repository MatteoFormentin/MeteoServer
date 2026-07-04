const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.getUserById = async function (id) {
    const query = "SELECT Id, Email, Name, Admin FROM User WHERE Id = ?";
    let user;
    try {
        const res = await database.asynchQuery(query, [id]);
        if (res.length === 0) {
            user = undefined;
        } else {
            user = {
                id: res[0].Id,
                email: res[0].Email,
                name: res[0].Name,
                admin: res[0].Admin
            };
        }
    } catch (err) {
        logger.error(`DATABASE: Error getting users id: ${id}`);
        throw err;
    }
    return user;
};
