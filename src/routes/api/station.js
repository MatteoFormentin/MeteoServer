const express = require("express");
const router = express.Router();
const db = require("../../database/database");
const logger = require("../../utils/logger");

function getNotFound() {
    return {
        error: {
            code: "404",
            message: "Station not found"
        }
    };
}

function getServerError() {
    return {
        error: {
            code: "500",
            message: "Iternal Server Error"
        }
    };
}

//TODO: Validate dates params

/* GET single or all station. */
router.get("/:station_id", (req, res) => {
    const ip = req.headers["x-forwarded-for"] || req.connection.remoteAddress;
    if (req.params.station_id) {
        //GET HISTORY DATA
        if (req.query.date_start && req.query.date_end) {
            db.queryHistoryStationData(req.params.station_id, req.query.date_start, req.query.date_end).then((data) => {
                if (data) {
                    res.status(200).json(data);
                } else {
                    res.status(404).json(getNotFound());
                }
            }).catch(() => {
                logger.error(`API: Error processing get station history data\nstation id: ${req.params.station_id}\nRemote IP: ${ip}`);
                res.status(500).json(getServerError());
            });
        //NO PARAMS -> GET LAST DATA
        } else {
            db.querySingleStationLastData(req.params.station_id).then((data) => {
                if (data) {
                    res.status(200).json(data);
                } else {
                    res.status(404).json(getNotFound());
                }
            }).catch(() => {
                logger.error(`API: Error processing get station last data\nstation id: ${req.params.station_id}\nRemote IP: ${ip}`);
                res.status(500).json(getServerError());
            });
        }
    }
}).get("/", (req, res) => {
    const ip = req.headers["x-forwarded-for"] || req.connection.remoteAddress;
    db.listStation().then((data) => {
        if (data !== undefined) {
            res.json(data);
        } else {
            res.json(getNotFound());
        }
    }).catch(() => {
        logger.error(`API: Error processing list all station\nRemote IP: ${ip}`);
        res.json(getServerError());
    });
});

module.exports = router;
