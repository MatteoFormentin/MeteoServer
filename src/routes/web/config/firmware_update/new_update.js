const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const { check, validationResult } = require("express-validator");
const db = require("../../../../database/database");
const logger = require("../../../../utils/logger");
const isAuthenticated = require("../../../../passport/is_auth");
const isAdmin = require("../../../../passport/is_admin");
const { FIRMWARE_UPDATE_DIR } = require("../../../../utils/paths");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        return cb(null, FIRMWARE_UPDATE_DIR);
    },
    filename: (req, file, cb) => {
        const file_name = `${req.body.Model}_${Date.now()}.bin`;
        return cb(null, file_name);
    }
});

const upload = multer({ storage });

/* POST new update. */
router.post("/", isAuthenticated, isAdmin, upload.single("File"), [
    check("Model").exists().withMessage("Inserisci un Modello"),
    check("Version").exists().isLength({ min: 5, max: 5 }).withMessage("Inserisci una Versione")
],
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            req.flash("info", errors.array()[0].msg);
            try {
                fs.unlinkSync(path.join(FIRMWARE_UPDATE_DIR, req.file.filename));
            } catch (err) {
                logger.error("Error saving firmware update file to server");
            }
            return res.redirect("/config/configuration");
        }

        db.createFirmwareUpdate(req.body.Model, req.body.Version, req.file.filename).then(() => {
            req.flash("info", "Aggiornamento creato");
            res.redirect("/config/configuration");
        }).catch(() => {
            req.flash("info", "Errore");
            res.redirect("/config/configuration");
        });
    });

module.exports = router;
