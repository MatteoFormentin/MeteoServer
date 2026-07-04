const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const { check, validationResult } = require("express-validator");
const db = require("../../../database/database");
const isAuthenticated = require("../../../passport/is_auth");

/* POST new user. */
router.post("/", isAuthenticated, [
    check("Email").isEmail().withMessage("Inserisci una mail valida"),
    check("Name").exists(),
    check("Password").exists().isLength({ min: 5 }).withMessage("La password deve essere lunga almeno 5 caratteri")
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        req.flash("info", errors.array()[0].msg);
        return res.redirect("/config/configuration");
    }

    if (req.body.Password === req.body.PasswordConfirm) {
        let admin_on = "false";
        if (req.body.Admin === "on") {
            admin_on = "true";
        }

        const hash = crypto.createHash("sha256");
        db.createUser(req.body.Email, req.body.Name, hash.update(req.body.Password).digest("hex"), admin_on).then(() => {
            req.flash("info", "Utente creato");
            res.redirect("/config/configuration");
        }).catch(() => {
            req.flash("info", "Errore");
            res.redirect("/config/configuration");
        });
    } else {
        req.flash("info", "Le password non corrispondono");
        res.redirect("/config/configuration");
    }
});

module.exports = router;
