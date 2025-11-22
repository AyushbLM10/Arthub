const winston = require("winston");

require("winston-daily-rotate-file");


 

const errorTransport = new winston.transports.DailyRotateFile({

    filename: "logs/errors/errors-%DATE%.log",

    datePattern: "YYYY-MM-DD",

    level: "error",

    maxSize: "10m",

    maxFiles: "14d"

})


 

const errorLoggerConfig = winston.createLogger({

    level: "error",

    format: winston.format.combine(

        winston.format.timestamp(),

        winston.format.printf(({ timestamp, message }) => {

            return `${timestamp} | ${message}`

        })

    ),

    transports: [

        errorTransport, new winston.transports.Console()

    ]

})



 

const errorLogger = (err, req, res, next) => {


 

    if (err) {

        errorLoggerConfig.error(`${req.method} | ${req.url} | ${err.message} | ${JSON.stringify(err.errors)}`);


 

        res.status(err.status || 500).json({ success: false, message: err.message, errors: err.errors ? err.errors : [] });

    }


 

    next()

}




 

module.exports = errorLogger;












