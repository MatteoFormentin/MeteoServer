const database = require("../../connection");
const logger = require("../../../utils/logger");

module.exports.deleteStation = async function (id) {
    const delete_station_query = "DELETE FROM Station WHERE Id=?";
    let res;
    try {
        res = await database.asynchQuery(delete_station_query, [id]);
    } catch (err) {
        logger.error(`DATABASE: Error deleting station id: ${id}, message: ${err.message}`);
        throw err;
    }
    return res;
};
