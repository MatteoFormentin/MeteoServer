const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.queryUpdateAvailable = async function (model) {
    const query = "SELECT Id, Model, Version, FileName, Stamp FROM FirmwareUpdate WHERE Model=? ORDER BY Stamp DESC";
    let station_update_available;
    try {
        const res = await database.asynchQuery(query, [
            model
        ]);
        if (res.length === 0) {
            station_update_available = [];
        } else {
            station_update_available = {
                id: res[0].Id,
                model: res[0].Model,
                version: res[0].Version,
                file_name: res[0].FileName
            };
        }
    } catch (err) {
        logger.error(`DATABASE: Error quering for firmware update available by model: ${model}`);
        throw err;
    }
    return station_update_available;
};
