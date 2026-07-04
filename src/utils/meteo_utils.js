const forecast = require("./forecast");

function seaLevelPressure(pressure, altitude) {
    return Math.round(pressure + (altitude / 8) * 100) / 100; //mbar/hpa
}

//Punto di Rugiada
function dewPoint(temperature, humidity) {
    const pres_vap_sat = 6.11 * Math.pow(10, (7.5 * temperature) / (237.7 + temperature));
    const pres_vap_eff = (humidity * pres_vap_sat) / 100;
    const dew_point = (-430.22 + 237.7 * Math.log(pres_vap_eff)) / (-Math.log(pres_vap_eff) + 19.08);
    return Math.round(dew_point * 10) / 10;
}

//Temperatura percepita
function humidex(temperature, humidity) {
    if (temperature < 21 || humidity < 20) return temperature;
    const humidex_val = temperature + 0.5555 * (6.112 * humidity / 100 * Math.pow(10, ((7.5 * temperature) / (237.7 + temperature))) - 10);
    return Math.round(humidex_val * 10) / 10;
}

//Temperatura percepita a causa del vento
function windchill(temperature, wind) {
    if (temperature > 10) return "N/A";
    const wind_speed = wind * 3.6; //Km/h -> m/s
    if (temperature <= 10 || !(wind_speed <= 25 && wind_speed >= 1.78)) return temperature;
    const windchill_val = (0.45 * Math.pow(wind_speed, 0.5) + 0.47 - wind_speed) * (temperature - 33) + 33;
    return Math.round(windchill_val * 10) / 10;
}

function degToCardinal(direction) {
    if (direction < 22.5) return "N";
    if (direction < 45) return "NNE";
    if (direction < 67.5) return "NE";
    if (direction < 90) return "ENE";
    if (direction < 112.5) return "E";
    if (direction < 135) return "ESE";
    if (direction < 157.5) return "SE";
    if (direction < 180) return "SSE";
    if (direction < 202.5) return "S";
    if (direction < 225) return "SSW";
    if (direction < 247.5) return "SW";
    if (direction < 270) return "WSW";
    if (direction < 292.5) return "W";
    if (direction < 315) return "WNW";
    if (direction < 337.5) return "NW";
    if (direction < 360) return "NNW";
}

function calcBarometerDifference(val) {
    if (val.length === 1) return 0;
    let prec = 0;
    let difference = 0;
    for (let i = 0; i < val.length; i++) {
        const curr = val[i];
        if (i !== 0) {
            difference += curr - prec;
        }
        prec = curr;
    }
    return difference;
}

function iqa(pm25, pm10) {
    let iqa_pm25 = 0;
    let iqa_pm10 = 0;

    if (pm25 >= 0 && pm25 < 10) {
        iqa_pm25 = 4;
    }
    if (pm25 >= 10 && pm25 < 20) {
        iqa_pm25 = 3;
    }
    if (pm25 >= 20 && pm25 < 25) {
        iqa_pm25 = 2;
    }
    if (pm25 >= 25 && pm25 < 30) {
        iqa_pm25 = 1;
    }
    if (pm25 >= 30) {
        iqa_pm25 = 0;
    }

    if (pm10 >= 0 && pm10 < 20) {
        iqa_pm10 = 4;
    }
    if (pm10 >= 20 && pm10 < 35) {
        iqa_pm10 = 3;
    }
    if (pm10 >= 35 && pm10 < 50) {
        iqa_pm10 = 2;
    }
    if (pm10 >= 50 && pm10 < 100) {
        iqa_pm10 = 1;
    }
    if (pm10 >= 100) {
        iqa_pm10 = 0;
    }

    return Math.min(iqa_pm10, iqa_pm25);
}

module.exports = {
    seaLevelPressure,
    dewPoint,
    humidex,
    windchill,
    degToCardinal,
    calcBarometerDifference,
    iqa,
    forecast: forecast.forecast
};
