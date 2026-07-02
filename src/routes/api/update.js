const express = require("express");
const router = express.Router();
const db = require("../../database/database");
const logger = require("../../utils/logger");

/* POST new data from sensor. */
router.post("/", (req, res) => {
    const ip = req.headers["x-forwarded-for"] || req.connection.remoteAddress;
    const data = req.body;
    if (!data) {
        logger.error(`API: Bad request from station update (no data sended)\nStation IP: ${ip}`);
        res.status(400).json({
            error: {
                code: "400",
                message: "Bad request"
            }
        });
        return;
    }

    db.updateStationData(data).then((result) => {
        if (result) {
            logger.info(`API: New data from station\nModel:${data.model}\nStation IP: ${ip}`);
            res.status(200).send("ok");
        } else {
            logger.info(`API: Unathorized data update\nData: ${JSON.stringify(data)}\nStation IP: ${ip}`);
            res.status(401).json({
                error: {
                    code: "401",
                    message: "Unhauthorized"
                }
            });
        }
    }).catch(() => {
        logger.error(`API: Error processing station update\nData: ${JSON.stringify(data)}\nStation IP: ${ip}`);
        res.status(500).json({
            error: {
                code: "500",
                message: "Iternal Server Error"
            }
        });
    });
});

module.exports = router;
