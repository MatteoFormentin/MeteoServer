const express = require("express");
const router = express.Router();
const db = require("../../database/database");
const dateConvert = require("../../utils/date_convert");

/* GET home page. */
router.get("/", (req, res) => {
    db.queryLastDataFromAllStation().then((data) => {
        data.forEach((item) => {
            item.online = dateConvert.checkOnline(item.last_update);
        });
        res.render("index", {
            title: "Meteo Server",
            logged_user: req.user,
            message: req.flash(),
            data
        });
    }).catch(() => {
        req.flash("info", "Errore");
        res.redirect("/");
    });
});

module.exports = router;
