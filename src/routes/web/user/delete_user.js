const express = require("express");
const router = express.Router();
const db = require("../../../database/database");
const isAuthenticated = require("../../../passport/is_auth");

/* POST delete user. */
router.post("/", isAuthenticated, (req, res) => {
    if (parseInt(req.user.Id) !== parseInt(req.body.UserId)) {
        db.deleteUser(req.body.UserId).then(() => {
            req.flash("info", "Utente cancellato");
            res.redirect("/config/configuration");
        }).catch(() => {
            req.flash("info", "Errore");
            res.redirect("/config/configuration");
        });
    } else {
        req.flash("info", "Impossibile cancellare l'utente loggato");
        res.redirect("/config/configuration");
    }
});

module.exports = router;
