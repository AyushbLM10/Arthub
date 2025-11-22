
const mongoose = require("mongoose");


 

const favouriteSchema = new mongoose.Schema({

    userId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User"

    },

    artId: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Art"

    },

})


 

const Favourite = mongoose.model("Favourite", favouriteSchema);


 

module.exports = Favourite







