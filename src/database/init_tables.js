const crypto = require("crypto");
const database = require("./connection");
const logger = require("../utils/logger");

/*
* First startup database init
*/
module.exports = async function initTables() {
    try {
        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS User(
    Id Int NOT NULL AUTO_INCREMENT,
    Email Varchar(255) NOT NULL,
    Name Varchar(255) NOT NULL,
    Password Varchar(255) NOT NULL,
    Admin ENUM('true', 'false') NOT NULL,
    PRIMARY KEY (Id),
    UNIQUE (Email)
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS sessions(
session_id varchar(128) COLLATE utf8mb4_bin NOT NULL,
expires int(11) unsigned NOT NULL,
data mediumtext COLLATE utf8mb4_bin,
PRIMARY KEY(session_id)
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS Station(
    Id Int NOT NULL AUTO_INCREMENT,
    StationName Varchar(255) NOT NULL,
    Location Varchar(255) NOT NULL,
    Latitude Float NOT NULL,
    Longitude Float NOT NULL,
    Altitude Int NOT NULL,
    Model Varchar(255),
    FirmwareVersion Varchar(5),
    Token Varchar(255),
    LastUpdate DATETIME,
    PRIMARY KEY (Id)
);`);

        //Seed default Admin User (You should delete it after initial configuration)
        await database.asynchQuery("SELECT * FROM User").then((rows) => {
            if (rows[0] === undefined) {
                const hash = crypto.createHash("sha256");
                database.query("INSERT INTO User(Email, Name, Password, Admin) VALUES (?, ?, ?, ?)",
                    [
                        "admin@meteoserver.com",
                        "admin",
                        hash.update("password").digest("hex"),
                        true
                    ]
                );
            }
        });

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS Temperature(
    Id Int NOT NULL,
    Val Float,
    Stamp DATETIME,
    FOREIGN KEY (Id)
    REFERENCES Station (Id)
    ON DELETE CASCADE
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS Pressure(
    Id Int NOT NULL,
    Val Float,
    Stamp DATETIME,
    FOREIGN KEY (Id)
    REFERENCES Station (Id)
    ON DELETE CASCADE
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS Humidity(
    Id Int NOT NULL,
    Val Float,
    Stamp DATETIME,
    FOREIGN KEY (Id)
    REFERENCES Station (Id)
    ON DELETE CASCADE
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS Rain(
    Id Int NOT NULL,
    Val Float,
    Stamp DATETIME,
    FOREIGN KEY (Id)
    REFERENCES Station (Id)
    ON DELETE CASCADE
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS Wind(
    Id Int NOT NULL,
    Speed Float,
    Direction Float,
    Stamp DATETIME,
    FOREIGN KEY (Id)
    REFERENCES Station (Id)
    ON DELETE CASCADE
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS Lighting(
    Id Int NOT NULL,
    Distance Float,
    Stamp DATETIME,
    FOREIGN KEY (Id)
    REFERENCES Station (Id)
    ON DELETE CASCADE
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS AirQuality(
    Id Int NOT NULL,
    PM25 Float,
    PM10 Float,
    Stamp DATETIME,
    FOREIGN KEY (Id)
    REFERENCES Station (Id)
    ON DELETE CASCADE
);`);

        await database.asynchQuery(`CREATE TABLE IF NOT EXISTS FirmwareUpdate(
    Id Int NOT NULL AUTO_INCREMENT,
    Model Varchar(255) NOT NULL,
    Version Varchar(5) NOT NULL,
    FileName Varchar(255) NOT NULL,
    Stamp DATETIME  NOT NULL,
    PRIMARY KEY (Id)
);`);
    } catch (err) {
        logger.error("DATABASE: Can't connect to database. Check configuration.");
        throw err;
    }
};
