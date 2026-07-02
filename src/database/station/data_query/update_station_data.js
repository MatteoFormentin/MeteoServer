const moment = require("moment");
const database = require("../../connection");
const logger = require("../../../utils/logger");

module.exports.updateStationData = async function (data) {

    /*
        DATA OBJECT STRUCTURE
        {
            "token": "uuid",
            "model": "esp_station",
            "firmware_version": "1.0.1",
            "temperature": 10,
            "pressure": 10,
            "humidity": 10,
            "rain": 10,
            "wind": {
                "speed": 10,
                "direction": 0
            },
            "lighting": 10,
            "air_quality": {
                "PM25": 10,
                "PM10": 10
            }
        }
     */

    let station = await database.asynchQuery("SELECT * FROM Station WHERE Token=?", [data.token]);

    //Unauthorized request
    if (station.length === 0) {
        return false;
    }

    station = station[0];

    const insert_temperature = "INSERT INTO Temperature (Id, Val, Stamp) VALUES (?, ?, ?)";
    const insert_pressure = "INSERT INTO Pressure (Id, Val, Stamp) VALUES (?, ?, ?)";
    const insert_humidity = "INSERT INTO Humidity (Id, Val, Stamp) VALUES (?, ?, ?)";
    const insert_rain = "INSERT INTO Rain (Id, Val, Stamp) VALUES (?, ?, ?)";
    const insert_wind = "INSERT INTO Wind (Id, Speed, Direction, Stamp) VALUES (?, ?, ?, ?)";
    const insert_lighting = "INSERT INTO Lighting (Id, Distance, Stamp) VALUES (?, ?, ?)";
    const insert_air_quality = "INSERT INTO AirQuality (Id, PM25, PM10, Stamp) VALUES (?, ?, ?, ?)";

    const station_last_update = "UPDATE Station SET LastUpdate=? WHERE Id=?";
    const station_ota = "UPDATE Station SET FirmwareVersion=?, Model=? WHERE Id=?";

    const timestamp = moment.utc().format("Y-M-D H:mm");

    if (Object.hasOwn(data, "temperature")) {
        try {
            await database.asynchQuery(insert_temperature, [station.Id, data.temperature, timestamp]);
        } catch (err) {
            logger.error(`DATABASE: Error inserting new Temperature, message: ${err.message}`);
            throw err;
        }
    }

    if (Object.hasOwn(data, "pressure")) {
        try {
            await database.asynchQuery(insert_pressure, [station.Id, data.pressure, timestamp]);
        } catch (err) {
            logger.error(`DATABASE: Error inserting new Pressure, message: ${err.message}`);
            throw err;
        }
    }

    if (Object.hasOwn(data, "humidity")) {
        try {
            await database.asynchQuery(insert_humidity, [station.Id, data.humidity, timestamp]);
        } catch (err) {
            logger.error(`DATABASE: Error inserting new Humidity, message: ${err.message}`);
            throw err;
        }
    }

    if (Object.hasOwn(data, "rain")) {
        try {
            await database.asynchQuery(insert_rain, [station.Id, data.rain, timestamp]);
        } catch (err) {
            logger.error(`DATABASE: Error inserting new Rain, message: ${err.message}`);
            throw err;
        }
    }

    if (Object.hasOwn(data, "wind")) {
        try {
            await database.asynchQuery(insert_wind, [station.Id, data.wind.speed, data.wind.direction, timestamp]);
        } catch (err) {
            logger.error(`DATABASE: Error inserting new Wind, message: ${err.message}`);
            throw err;
        }
    }

    if (Object.hasOwn(data, "lighting")) {
        try {
            await database.asynchQuery(insert_lighting, [station.Id, data.lighting, timestamp]);
        } catch (err) {
            logger.error(`DATABASE: Error inserting new Lighting, message: ${err.message}`);
            throw err;
        }
    }

    if (Object.hasOwn(data, "air_quality")) {
        try {
            await database.asynchQuery(insert_air_quality, [station.Id, data.air_quality.PM25, data.air_quality.PM10, timestamp]);
        } catch (err) {
            logger.error(`DATABASE: Error inserting new AirQuality, message: ${err.message}`);
            throw err;
        }
    }

    //Update Last Update station field
    try {
        await database.asynchQuery(station_last_update, [timestamp, station.Id]);
    } catch (err) {
        logger.error(`DATABASE: Error updating LastUpdate, message: ${err.message}`);
        throw err;
    }

    //Update model and firmware version
    if (Object.hasOwn(data, "model") && Object.hasOwn(data, "firmware_version")) {
        try {
            await database.asynchQuery(station_ota, [
                data.firmware_version,
                data.model,
                station.Id
            ]);
        } catch (err) {
            logger.error(`DATABASE: Error init tables, message: ${err.message}`);
            throw err;
        }
    }

    return true;
};
