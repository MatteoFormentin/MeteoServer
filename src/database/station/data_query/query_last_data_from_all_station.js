const database = require("../../connection");
const db = require("../../database");

module.exports.queryLastDataFromAllStation = async function () {
    const allStationData = [];
    const station = await database.asynchQuery("SELECT * FROM Station");

    for (let i = 0; i < station.length; i++) {
        const data = await db.querySingleStationLastData(station[i].Id);
        allStationData.push(data);
    }

    return allStationData;
};
