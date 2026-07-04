const express = require("express");
const router = express.Router();
const db = require("../../database/database");
const isAuthenticated = require("../../passport/is_auth");

/* GET map page. */

router.get("/", isAuthenticated, (req, res) => {
    db.queryLastDataFromAllStation().then((data) => {
        res.render("map", {
            title: "Meteo Server",
            stations_data: JSON.stringify(data),
            mapbox_token: process.env.MAPBOX_TOKEN,
            logged_user: req.user,
            message: req.flash()
        });
    }).catch(() => {
        req.flash("info", "Errore");
        res.redirect("/");
    });
});

module.exports = router;
