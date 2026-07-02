const express = require("express");
const router = express.Router();
const moment = require("moment");
const db = require("../../../database/database");
const logger = require("../../../utils/logger");
const isAuthenticated = require("../../../passport/is_auth");
const isAdmin = require("../../../passport/is_admin");

/* POST delete data. */
router.post("/", isAuthenticated, isAdmin, (req, res) => {
    const time = moment.utc(req.body.Stamp, "D/M/Y H:mm").format("Y-M-D H:mm");

    const deleteByType = {
        Temperature: db.deleteSingleTemperature,
        Humidity: db.deleteSingleHumidity,
        Pressure: db.deleteSinglePressure,
        Rain: db.deleteSingleRain,
        Wind: db.deleteSingleWind,
        Lighting: db.deleteSingleLighting,
        AirQuality: db.deleteSingleAirQuality
    };

    const deleteFn = deleteByType[req.body.Type];
    if (deleteFn) {
        deleteFn(req.body.Id, time).catch((err) => {
            logger.error(`DATABASE: Error deleting ${req.body.Type} data, message: ${err.message}`);
        });
    }

    res.redirect("back");
});

module.exports = router;
