
const jwt = require("jsonwebtoken");

const User = require("../models/user.model");


 

const generateAccessToken = async (payload) => {

    const token = jwt.sign(payload, process.env.JWT_KEY, { expiresIn: "15m" });

    console.log("ACCESS TOKEN = ", token)

    return token;

}


 

const generateRefreshToken = async (payload) => {

    const token = jwt.sign(payload, process.env.REFRESH_TOKEN_KEY, { expiresIn: "7d" });

    console.log("REFRESH TOKEN = ", token)

    return token;

}



 

const refreshTokenPayload = async (token) => {

    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_KEY);


 

    return decoded

}


 

module.exports = { generateAccessToken, generateRefreshToken, refreshTokenPayload };
