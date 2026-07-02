const express = require("express");
const router = express.Router();
const passport = require("passport");

router.get("/", (req, res) => {
    if (req.isAuthenticated()) {
        res.redirect("/");
    } else {
        res.render("login", {
            title: "Meteo Server",
            logged_user: req.user,
            message: req.flash()
        });
    }
});

//Dati inviati per effettuare il login
router.post("/",
    passport.authenticate("login", {
        successRedirect: "/",
        failureRedirect: "/login",
        failureFlash: true
    })
);

module.exports = router;
