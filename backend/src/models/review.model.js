

const mongoose = require("mongoose");


 

const reviewSchema = new mongoose.Schema({

    userId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User"

    },

    artId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Art"

    },

    message: {

        type: String,

        required: true

    },

    rating: {

        type: Number,

        min: [1, "Minimum rating cannot be less than 1"],

        max: [5, "Maximum rating cannot be greater than 1"]

    },

})


 

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review