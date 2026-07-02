const moment = require("moment");
const database = require("../connection");
const logger = require("../../utils/logger");

module.exports.createFirmwareUpdate = async function (model, version, file_name) {
    const query = "INSERT INTO FirmwareUpdate(Model, Version, FileName, Stamp) VALUES (?, ?, ?, ?)";
    let res;
    try {
        res = await database.asynchQuery(query, [
            model,
            version,
            file_name,
            moment.utc().format("Y-M-D H:mm")
        ]);
    } catch (err) {
        logger.error("DATABASE: Error creating firmware update");
        throw err;
    }
    return res;
};
