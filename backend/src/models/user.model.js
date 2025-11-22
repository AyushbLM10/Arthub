const mongoose = require("mongoose")

const brcypt = require("bcryptjs");

const HASH_SALT = 10;


 

const userSchema = new mongoose.Schema({

    fullName: {

        type: String,

        required: [true, "Name is required"],

        trim: true,

        minlength: [3, 'Name must be at least 3 characters long'],

        maxlength: [20, 'Name cannot exceed 50 characters']

    },

    email: {

        type: String,

        required: [true, "Email is required"],

        unique: true,

        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"]

    },

    password: {

        type: String,

        required: [true, "Password is required"],

        minlength: [6, "Password must be atleast 6 characters long"]

    },

    isArtist: {

        type: Boolean,

        default: false

    },

    profilePhoto: {

        type: String,

    },

    bio: {

        type: String,

        trim: true,

        maxlength: [1000, 'Bio cannot exceed 1000 characters'],

        default: null

    },

    portfolio: {

        type: String,

        trim: true,

        maxlength: [2000, 'Portfolio description cannot exceed 2000 characters'],

        default: null

    },

    socialMediaLinks: {

        facebook: { type: String, default: '' },

        instagram: { type: String, default: '' },

        twitter: { type: String, default: '' },

        website: { type: String, default: '' }

    },

    isEmailVerified: {

        type: Boolean,

        default: false

    },

    refreshTokenVersion: {

        type: Number,

        default: 0

    },

    verificationUrl: {

        type: String,

        default: ""

    },

    verificationUrlValidity: {

        type: Date,

    }


 

}, {

    timestamps: true

})


 

userSchema.pre("save", async function (next) {

    if (!this.isModified("password")) return next();


 

    this.password = await brcypt.hashSync(this.password, HASH_SALT)


 

    next()

})


 

userSchema.pre("findOneAndUpdate", async function (next) {


 

    const update = this.getUpdate();


 

    if (update.password) {

        update.password = await brcypt.hashSync(this.password, HASH_SALT)

        this.setUpdate(update);

    }


 

    next()

})



 

userSchema.methods.matchPassword = async function (enteredPassword) {

    return await brcypt.compare(enteredPassword, this.password);

}


 

const User = mongoose.model("User", userSchema);


 

module.exports = User;