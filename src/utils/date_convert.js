const moment = require("moment");

function checkOnline(d) {
    const now = moment.utc();
    const last_update = moment.utc(d, "D/M/Y H:mm");
    return now.diff(last_update) <= 60 * 1000 * 60 * 2;
}

module.exports.checkOnline = checkOnline;
