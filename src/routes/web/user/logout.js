const express = require("express");
const router = express.Router();
const isAuthenticated = require("../../../passport/is_auth");

router.get("/", isAuthenticated, (req, res) => {
    req.logout(() => {
        res.redirect("/");
    });
});

module.exports = router;
