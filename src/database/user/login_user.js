const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.loginUser = async function (user_email, user_password) {
    const query = "SELECT Id, Email, Name, Admin FROM User WHERE Email = ? AND Password=?";
    let user;
    try {
        const res = await database.asynchQuery(query, [
            user_email,
            user_password
        ]);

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
        logger.error(`DATABASE: Error logging user email: ${user_email}`);
        throw err;
    }

    return user;
};
