const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.deleteFirmwareUpdate = async function (update_id) {
    const delete_update_query = "DELETE FROM FirmwareUpdate WHERE Id=?";

    let res;
    try {
        res = await database.asynchQuery(delete_update_query, [
            update_id
        ]);
    } catch (err) {
        logger.error(`DATABASE: Error deleting firmware update id: ${update_id}`);
        throw err;
    }
    return res;
};
