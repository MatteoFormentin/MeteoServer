const moment = require("moment");
const { v4: uuidv4 } = require("uuid");
const database = require("../../connection");
const logger = require("../../../utils/logger");

module.exports.createStation = async function (station_name, location, latitude, longitude, altitude) {
    const timestamp = moment.utc().format("Y-M-D H:mm");
    const query = "INSERT INTO Station (StationName, Location, Latitude, Longitude, Altitude, Token, LastUpdate) VALUES (?, ?, ?, ?, ?, ?, ?)";
    let res;
    try {
        res = await database.asynchQuery(query, [
            station_name,
            location,
            latitude,
            longitude,
            altitude,
            uuidv4(),
            timestamp
        ]);
    } catch (err) {
        logger.error(`DATABASE: Error creating station, message: ${err.message}`);
        throw err;
    }
    return res;
};
