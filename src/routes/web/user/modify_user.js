const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const { check, validationResult } = require("express-validator");
const db = require("../../../database/database");
const isAuthenticated = require("../../../passport/is_auth");

/* POST modify user. */
router.post("/", isAuthenticated, [
    check("ModifyUserEmail").exists().isEmail().withMessage("Inserisci una mail valida"),
    check("ModifyUserName").exists().withMessage("Inserisci un nome utente")
], (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        req.flash("info", errors.array()[0].msg);
        return res.redirect("/config/configuration");
    }

    let admin_on = "false";
    if (req.body.ModifyUserAdmin === "on") {
        admin_on = "true";
    }

    if (req.body.ModifyUserPassword !== "") {
        if (req.body.ModifyUserPassword === req.body.ModifyUserPasswordConfirm) {
            const hash = crypto.createHash("sha256");
            db.modifyUserPassword(req.body.ModifyUserEmail, req.body.ModifyUserName, admin_on, req.body.ModifyUserId, hash.update(req.body.ModifyUserPassword).digest("hex")).then(() => {
                req.flash("info", "Password Modificata");
                res.redirect("/config/configuration");
            }).catch(() => {
                req.flash("info", "Errore");
                res.redirect("/config/configuration");
            });
        } else {
            req.flash("info", "Le password non corrispondono");
            res.redirect("/config/configuration");
        }
    } else {
        db.modifyUser(req.body.ModifyUserEmail, req.body.ModifyUserName, admin_on, req.body.ModifyUserId).then(() => {
            req.flash("info", "Utente Modificato");
            res.redirect("/config/configuration");
        }).catch(() => {
            req.flash("info", "Errore");
            res.redirect("/config/configuration");
        });
    }
});

module.exports = router;
