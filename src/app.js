const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const compression = require("compression");
const flash = require("connect-flash");
const helmet = require("helmet");
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);

const logger = require("./utils/logger");
const database = require("./database/connection");

/*DATABASE MySQL - required for its startup side effects (connect + init tables)*/
require("./database/database");

/*PASSPORT*/
const passport = require("passport");
const initPassport = require("./passport/init_passport");
initPassport();

/*Express*/
const app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(helmet());
app.use(compression());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

const sessionStore = new MySQLStore({}, database);

app.use(
  session({
    secret: "keyboard cat",
    resave: true,
    saveUninitialized: true,
    store: sessionStore,
    cookie: {
      maxAge: 24 * 3600000 //One hour login max (in millisecond)
    }
  })
);

app.use(passport.initialize());
app.use(passport.session());
app.use(flash());

/*Web Routing*/
const indexRouter = require("./routes/web/index");
const history = require("./routes/web/history");
const station = require("./routes/web/station");

const map = require("./routes/web/map");
const login = require("./routes/web/user/login");
const logout = require("./routes/web/user/logout");
const newUser = require("./routes/web/user/new_user");
const modifyUser = require("./routes/web/user/modify_user");
const deleteUser = require("./routes/web/user/delete_user");
const configuration = require("./routes/web/config/configuration");
const configurationNewStation = require("./routes/web/config/station/new_station");
const configurationDeleteStation = require("./routes/web/config/station/delete_station");
const configurationModifyStation = require("./routes/web/config/station/modify_station");
const configurationDeleteData = require("./routes/web/config/delete_data");
const configurationNewUpdate = require("./routes/web/config/firmware_update/new_update");
const configurationDeleteUpdate = require("./routes/web/config/firmware_update/delete_update");

app.use("/", indexRouter);
app.use("/history", history);
app.use("/station", station);
app.use("/map", map);

app.use("/login", login);
app.use("/logout", logout);
app.use("/user/new_user", newUser);
app.use("/user/modify_user", modifyUser);
app.use("/user/delete_user", deleteUser);

app.use("/config/configuration", configuration);
app.use("/config/station/new_station", configurationNewStation);
app.use("/config/station/delete_station", configurationDeleteStation);
app.use("/config/station/modify_station", configurationModifyStation);

app.use("/config/firmware_update/new_update", configurationNewUpdate);
app.use("/config/firmware_update/delete_update", configurationDeleteUpdate);

app.use("/config/delete_data", configurationDeleteData);

/*API Routing*/
const update = require("./routes/api/update");
const apiStation = require("./routes/api/station");
const firmwareUpdater = require("./routes/api/firmware_update");

//Data posting
app.use("/api/update", update);
app.use("/api/station", apiStation);
app.use("/api/firmware_update", firmwareUpdater);

// catch 404 and forward to error handler
app.use((req, res, next) => {
  next(createError(404));
});

// error handler
app.use((err, req, res, next) => {
  logger.error(`GENERIC ERROR: ${err.message}`);
  res.locals.message = err.message;
  process.exit(1);
});

logger.info("APP: Starting completed. MeteoServer Ready.");

app.listen(3000);
