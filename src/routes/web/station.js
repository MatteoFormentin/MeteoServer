const express = require("express");
const router = express.Router();
const db = require("../../database/database");

/* GET single or all station. */
router.get("/:station_id", (req, res) => {
    //Execute the async function
    if (req.params.station_id !== undefined) {
        db.querySingleStationLastData(req.params.station_id).then((data) => {
            if (data) {
                res.render("station", {
                    title: "Meteo Server",
                    logged_user: req.user,
                    message: req.flash(),
                    data
                });
            } else {
                res.redirect("/");
            }
        }).catch(() => {
            req.flash("info", "Errore");
            res.redirect("/");
        });
    } else {
        res.redirect("/");
    }
});

module.exports = router;
