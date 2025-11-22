const mongoose = require("mongoose");

const { minLength } = require("zod");


 

const artSchema = new mongoose.Schema({

    artist: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true

    },


 

    title: {

        type: String,

        required: [true, "Title of art is required"],

        minLength: [3, "Title must be of length greater than 3"]

    },


 

    description: {

        type: String,

        required: [true, "Art description is required"],

        minLength: [100, "Description should be of minimum 100 characters"]

    },


 

    price: {

        type: Number,

        default: 0

    },


 

    quantity: {

        type: Number,

        default: 1,

        min: [1, "Atleast one quantity is required"]

    },


 

    images: {

        type: [String]

    },


 

    artStyle: {

        type: String

    },


 

    isDeleted: {

        type: Boolean,

        default: false

    }


 

}, {

    timestamps: true

})


 

const Art = mongoose.model("Art", artSchema);


 

module.exports = Art   
