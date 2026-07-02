const express = require("express");
const router = express.Router();
const { check, validationResult } = require("express-validator");
const db = require("../../../../database/database");
const isAuthenticated = require("../../../../passport/is_auth");
const isAdmin = require("../../../../passport/is_admin");

/* GET configuration page. */
router.post("/", isAuthenticated, isAdmin, [
    check("ModifyStationName").exists().withMessage("Inserisci un nome"),
    check("ModifyLocation").exists().withMessage("Inserisci un luogo"),
    check("ModifyLatitude").exists().isFloat().withMessage("Inserisci una latitudine"),
    check("ModifyLongitude").exists().isFloat().withMessage("Inserisci un longitudine"),
    check("ModifyAltitude").exists().isInt().withMessage("Inserisci una altitudine")
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        req.flash("info", errors.array()[0].msg);
        return res.redirect("/config/configuration");
    }

    db.modifyStation(req.body.ModifyStationName, req.body.ModifyLocation, req.body.ModifyLatitude, req.body.ModifyLongitude, req.body.ModifyAltitude, req.body.ModifyId).then(() => {
        req.flash("info", "Stazione modificata");
        res.redirect("/config/configuration");
    }).catch(() => {
        req.flash("info", "Errore");
        res.redirect("/config/configuration");
    });
});

module.exports = router;
