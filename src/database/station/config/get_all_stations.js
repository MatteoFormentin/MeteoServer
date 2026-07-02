const database = require("../../connection");
const logger = require("../../../utils/logger");

module.exports.getAllStations = async function () {
    const query = "SELECT * FROM Station";
    const station = [];
    try {
        const res = await database.asynchQuery(query);
        for (const item of res) {
            station.push({
                id: item.Id,
                name: item.StationName,
                location: item.Location,
                latitude: item.Latitude,
                longitude: item.Longitude,
                altitude: item.Altitude,
                model: item.Model,
                firmware_version: item.FirmwareVersion,
                token: item.Token,
                last_update: item.LastUpdate
            });
        }
    } catch (err) {
        logger.error(`DATABASE: Error getting all station , message: ${err.message}`);
        throw err;
    }
    return station;
};
