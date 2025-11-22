const multer = require("multer");

const path = require("path");

const fs = require("fs");


 

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads/")

    },

    filename: function (req, file, cb) {

        const fileName = Date.now() + "-" + file.originalname;

        cb(null, fileName)

    }

})


 

const fileFilter = (req, file, cb) => {

    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"]

    console.log("file = ", file.mimetype)

    if (allowed.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(new Error("Only image files are allowed"), false)

    }

}


 

const uploadMiddleware = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 5 * 1024 * 1024   // 5MB per file

    }

})


 

module.exports = uploadMiddleware





 