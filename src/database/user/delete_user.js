const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.deleteUser = async function (user_id) {
    const query = "DELETE FROM User WHERE Id=?";
    let res;
    try {
        res = await database.asynchQuery(query, [
            user_id
        ]);
    } catch (err) {
        logger.error(`DATABASE: Error deleting user id: ${user_id}`);
        throw err;
    }

    return res;
};
