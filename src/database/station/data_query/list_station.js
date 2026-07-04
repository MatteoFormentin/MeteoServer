const database = require("../../connection");
const logger = require("../../../utils/logger");

module.exports.listStation = async function () {
    const station = [];
    try {
        const rows = await database.asynchQuery("SELECT Id, StationName, Location, Latitude, Longitude, Altitude FROM Station");
        for (const item of rows) {
            station.push({
                id: item.Id,
                name: item.StationName,
                location: item.Location,
                latitude: item.Latitude,
                longitude: item.Longitude,
                altitude: item.Altitude
            });
        }
    } catch (err) {
        logger.error(`DATABASE: Error getting all station (list), message: ${err.message}`);
        throw err;
    }
    return station;
};
