const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const db = require("../../../../database/database");
const logger = require("../../../../utils/logger");
const isAuthenticated = require("../../../../passport/is_auth");
const isAdmin = require("../../../../passport/is_admin");
const { FIRMWARE_UPDATE_DIR } = require("../../../../utils/paths");

/* POST delete update. */
router.post("/", isAuthenticated, isAdmin, async (req, res) => {
    try {
        const update = await db.queryUpdateById(req.body.Id);
        const file_path = path.join(FIRMWARE_UPDATE_DIR, update.file_name);
        try {
            fs.unlinkSync(file_path);
        } catch (err) {
            logger.error("Error deleting firmware update file from server");
        }

        await db.deleteFirmwareUpdate(req.body.Id);
        req.flash("info", "Aggiornamento cancellato");
        res.redirect("/config/configuration");
    } catch (err) {
        req.flash("info", "Errore");
        res.redirect("/config/configuration");
    }
});

module.exports = router;
