
const User = require("../models/user.model");

const { generateAccessToken, generateRefreshToken } = require("../utilities/jwtTokenGenerator");


 

// user login service

const loginService = async (email, password) => {

    const user = await User.findOne({ email: email }).select({

        _id: 1, fullName: 1, password: 1, email: 1, socialMediaLinks: 1, profilePhoto: 1, isArtist: 1

    });


 

    if (!user) {

        const err = new Error("Invalid credentials");

        err.status = 400;

        throw err;

    }


 

    const isMatch = await user.matchPassword(password);


 

    if (!isMatch) {

        const err = new Error("Invalid credentials");

        err.status = 400;

        throw err;

    }


 

    const accessToken = await generateAccessToken({ id: user._id, email: user.email })

    const refreshToken = await generateRefreshToken({ id: user._id, email: user.email, version: user.refreshTokenVersion });


 

    // Convert to plain object and remove password

    const userObj = user.toObject();

    delete userObj.password;


 

    return { accessToken, refreshToken, user: userObj };

}


 

// user register service

const registerService = async (userData) => {

    const exitingUser = await User.findOne({ email: userData.email });


 

    if (exitingUser) {

        const err = new Error("User already exists");

        err.status = 400;

        throw err;

    }


 

    const createdUser = await User.create(userData);


 

    return { user: createdUser };

}


 

// get logged in user service

const getUserService = async (id) => {

    const user = await User.findById(id).select({

        _id: 1, fullName: 1, password: 1, socialMediaLinks: 1, profilePhoto: 1, bio: 1, portfolio: 1

    });


 

    if (!user) throw new Error("User not found");


 

    return { user };

}


 

// user update service

const updateUserService = async ({ id, userData }) => {

    const exitingUser = await User.findById(id);


 

    console.info("updateUserService : ", exitingUser)


 

    if (!exitingUser) throw new Error("User not found");


 

    const updatedUser = await User.findOneAndUpdate({ _id: id }, userData, { new: true });


 

    return { user: updatedUser };

}


 

// refresh access service

const refreshAccessTokenService = async (id) => {

    const user = await User.findById(id);


 

    if (!user) {

        const err = new Error("User not found");

        err.status = 400;

        throw err;

    }


 

    const accessToken = await generateAccessToken({ id: user._id, email: user.email })

    const refreshToken = await generateRefreshToken({ id: user._id, email: user.email, version: user.refreshTokenVersion });


 

    return { accessToken, refreshToken, user };

}



 

// user logout service

const logoutService = async (userId) => {

    const user = await User.findById(userId);


 

    if (!user) {

        const err = new Error("User not found");

        err.status = 400;

        throw err;

    }



 

    const updatedUser = await User.findByIdAndUpdate(userId, { $inc: { refreshTokenVersion: 1 } })


 

    return null

}






 

module.exports = { loginService, registerService, getUserService, updateUserService, refreshAccessTokenService, logoutService }