const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.getAllFirmwareUpdates = async function () {
    const query = "SELECT * FROM FirmwareUpdate";
    const f_u = [];
    try {
        const res = await database.asynchQuery(query);
        for (const item of res) {
            f_u.push({
                id: item.Id,
                model: item.Model,
                version: item.Version,
                file_name: item.FileName,
                stamp: item.Stamp
            });
        }
    } catch (err) {
        logger.error("DATABASE: Error getting all firmware updates");
        throw err;
    }
    return f_u;
};
