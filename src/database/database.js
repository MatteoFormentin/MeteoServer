const logger = require("../utils/logger");
const database = require("./connection");
const initTables = require("./init_tables");

//STATION DATA
const queryLastDataFromAllStation = require("./station/data_query/query_last_data_from_all_station");
const querySingleStationLastData = require("./station/data_query/query_single_station_last_data");
const listStation = require("./station/data_query/list_station");
const updateStationData = require("./station/data_query/update_station_data");
const queryHistoryStationData = require("./station/data_query/query_history_station_data");
const deleteData = require("./station/data_query/delete_data");

//STATION
const createStation = require("./station/config/create_station");
const deleteStation = require("./station/config/delete_station");
const getAllStations = require("./station/config/get_all_stations");
const modifyStation = require("./station/config/modify_station");

//USER
const deleteUser = require("./user/delete_user");
const loginUser = require("./user/login_user");
const getUserById = require("./user/get_user_by_id");
const createUser = require("./user/create_user");
const modifyUser = require("./user/modify_user");
const getAllUsers = require("./user/get_all_users");

//FIRMWARE UPDATE
const queryUpdateAvailable = require("./firmware_update/query_update_available");
const createFirmwareUpdate = require("./firmware_update/create_firmware_update");
const deleteFirmwareUpdate = require("./firmware_update/delete_firmware_update");
const queryUpdateById = require("./firmware_update/query_update_by_id");
const getAllFirmwareUpdates = require("./firmware_update/get_all_firmware_updates");

initTables().catch((err) => {
    logger.error(`DATABASE: Error initializing tables, message: ${err.message}`);
    process.exit(1);
});

// Mutated in place (not reassigned) so modules that require this file while
// it is still loading (see query_last_data_from_all_station.js) keep a live
// reference to the fully populated exports once the require graph settles.
Object.assign(module.exports,
    database,
    queryLastDataFromAllStation,
    querySingleStationLastData,
    listStation,
    updateStationData,
    queryHistoryStationData,
    deleteData,
    createStation,
    deleteStation,
    getAllStations,
    modifyStation,
    loginUser,
    getUserById,
    deleteUser,
    createUser,
    modifyUser,
    getAllUsers,
    queryUpdateAvailable,
    queryUpdateById,
    createFirmwareUpdate,
    deleteFirmwareUpdate,
    getAllFirmwareUpdates
);
