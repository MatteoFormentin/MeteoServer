const express = require("express");
const router = express.Router();
const moment = require("moment");
const db = require("../../../database/database");
const isAuthenticated = require("../../../passport/is_auth");
const isAdmin = require("../../../passport/is_admin");

/* GET configuration page. */
router.get("/", isAuthenticated, isAdmin, (req, res) => {
    Promise.all([
        db.getAllStations(),
        db.getAllUsers(),
        db.getAllFirmwareUpdates()
    ]).then(([station, user, update]) => {
        station.forEach((item) => {
            item.last_update_formatted = item.last_update ? moment.utc(item.last_update).format("D/M/Y H:mm") : "N/A";
        });
        update.forEach((item) => {
            item.stamp_formatted = moment.utc(item.stamp).format("D/M/Y H:mm");
        });

        res.render("./config/configuration", {
            title: "Meteo Server",
            logged_user: req.user,
            message: req.flash(),
            station,
            user,
            update
        });
    }).catch(() => {
        req.flash("info", "Errore");
        res.redirect("/");
    });
});

module.exports = router;
