const express = require("express");
const router = express.Router();
const db = require("../../../../database/database");
const isAuthenticated = require("../../../../passport/is_auth");
const isAdmin = require("../../../../passport/is_admin");

/* POST delete station. */
router.post("/", isAuthenticated, isAdmin, (req, res) => {
    db.deleteStation(req.body.Id).then(() => {
        req.flash("info", "Stazione eliminata");
        res.redirect("/config/configuration");
    }).catch(() => {
        req.flash("info", "Errore");
        res.redirect("/config/configuration");
    });
});

module.exports = router;
