const express = require("express");
const router = express.Router();
const moment = require("moment");
const db = require("../../database/database");
const isAuthenticated = require("../../passport/is_auth");

/* GET history page. */
router.get("/", isAuthenticated, (req, res) => {

    //Check for empty date - limit result to current day
    const date_start = req.query.date_start || moment.utc().startOf("day").format("Y-M-D H:mm");
    const date_end = req.query.date_end || moment.utc().format("Y-M-D H:mm");

    //Elenco stazioni per menu selezione
    db.listStation().then((station) => {
        //A station is selected
        if (req.query.station_id && req.query.station_id !== "0") {
            db.queryHistoryStationData(req.query.station_id, date_start, date_end).then((data) => {
                if (req.query.type === "1") {
                    res.render("history/table", {
                        title: "Meteo Server",
                        logged_user: req.user,
                        type: 1,
                        data,
                        station,
                        date_start,
                        date_end
                    });
                } else {
                    res.render("history/chart", {
                        title: "Meteo Server",
                        logged_user: req.user,
                        type: 0,
                        data,
                        station,
                        date_start,
                        date_end
                    });
                }
            }).catch(() => {
                req.flash("info", "Errore");
                res.redirect("/");
            });
        } else { //Se non è selezionata una stazione non visualizzare niente
            res.render("history/history", {
                title: "Meteo Server",
                logged_user: req.user,
                message: req.flash(),
                station,
                date_start,
                date_end
            });
        }
    });
});

module.exports = router;
