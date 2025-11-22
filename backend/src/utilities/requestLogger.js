
const winston = require("winston");

require("winston-daily-rotate-file");


 

const requestTransport = new winston.transports.DailyRotateFile({

    filename: "logs/requests/requests-%DATE%.log",

    datePattern: "YYYY-MM-DD",

    level: "info",

    maxSize: "10m",

    maxFiles: "14d"

})


 

const requestLogger = winston.createLogger({

    format: winston.format.combine(

        winston.format.timestamp(),

        winston.format.printf(({ timestamp, message }) => {

            return `${timestamp} | ${message}`

        })

    ),

    transports: [

        requestTransport, new winston.transports.Console()

    ]

})


 

module.exports = requestLogger;



