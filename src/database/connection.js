const mysql = require("mysql");
const util = require("util");
const logger = require("../utils/logger");

if (!process.env.DB_HOST || !process.env.DB_NAME || !process.env.USER_DB || !process.env.PASS_DB) {
    logger.error("ENV: Missing some environment variables.");
    process.exit(1);
}

const database = mysql.createConnection({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.USER_DB,
    password: process.env.PASS_DB,
    timezone: "utc"
});

database.connect((err) => {
    if (err) {
        logger.error("DATABASE: Can't connect to database. Check configuration.");
        logger.error(err);
        process.exit(1);
    }
});

database.on("error", (err) => {
    logger.error("DATABASE: Connection error, shutting down.");
    logger.error(err);
    process.exit(1);
});

logger.info(`DATABASE: Connected to SQL database ${process.env.DB_NAME} at ${process.env.DB_HOST}`);

database.asynchQuery = util.promisify(database.query).bind(database);

module.exports = database;
