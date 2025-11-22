const express = require("express");

const cors = require("cors");

const authRoute = require("./routes/auth.routes");

const artRoute = require("./routes/art.routes");

const dotenv = require("dotenv");

const connectDB = require("./config/db.config");

const morgan = require("morgan");

const requestLogger = require("./utilities/request.logger");

const errorLogger = require("./utilities/errorLogger");

const seedUserData = require("./utilities/seed.data");


 

const app = express()


 

const stream = {

    write: (message) => {

        requestLogger.info(message.trim());

    }

}


 

dotenv.config()

connectDB();


 

app.use(morgan(" :method :url - :remote-addr", { stream }))


 

app.use(cors({

    origin: [

        "http://localhost:3000"

    ],

    credentials: true

}))


 

app.use(express.json({ limit: "10mb" }));

app.use(express.urlencoded());


 

// app.use(cors({ origin: "*" }))




 

const PORT = process.env.PORT;



 

app.use("/api/v1/auth", authRoute)

app.use("/api/v1/artworks", artRoute)


 

app.get("/api/v1/seed-data", async (req, res, next) => {

    try {

        await seedUserData();


 

        res.status(200).json({ message: "Data seeded successfully" })

    } catch (error) {

        res.status(500).json({ message: error.message })

    }

})



 

app.get("/api/v1/healthcheck", (_, res) => {

    return res.json({

        message: "Health check successfull",

        timeStamp: new Date().toISOString()

    })

})


 

app.use(errorLogger)


 

app.listen(PORT, () => {

    console.log(`Server is listening on port : ${PORT}`)

})


 

module.exports = app;


 