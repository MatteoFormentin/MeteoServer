const express = require("express");
const router = express.Router();
const { check, validationResult } = require("express-validator");
const db = require("../../../../database/database");
const isAuthenticated = require("../../../../passport/is_auth");
const isAdmin = require("../../../../passport/is_admin");

/* POST new station. */
router.post("/", isAuthenticated, isAdmin, [
    check("StationName").exists().withMessage("Inserisci un nome"),
    check("Location").exists().withMessage("Inserisci un luogo"),
    check("Latitude").exists().isFloat().withMessage("Inserisci una latitudine"),
    check("Longitude").exists().isFloat().withMessage("Inserisci un longitudine"),
    check("Altitude").exists().isInt().withMessage("Inserisci una altitudine")
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        req.flash("info", errors.array()[0].msg);
        return res.redirect("/config/configuration");
    }

    db.createStation(req.body.StationName, req.body.Location, req.body.Latitude, req.body.Longitude, req.body.Altitude).then(() => {
        req.flash("info", "Stazione creata");
        res.redirect("/config/configuration");
    }).catch(() => {
        req.flash("info", "Errore");
        res.redirect("/config/configuration");
    });
});

module.exports = router;
