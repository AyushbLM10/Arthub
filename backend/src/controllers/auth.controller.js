

 







const User = require("../models/user.model");

const { loginService, registerService, getUserService, refreshAccessTokenService, logoutService } = require("../services/auth.service");

const { refreshTokenPayload } = require("../utilities/jwtTokenGenerator");

const { validateRegisterData, validateLoginData } = require("../validations/auth.validations");




 

/**  

    @route POST/api/v1/auth/register

    @description Register user

    @body {

        email:string,  (required)

        password:string,  (required)

        fullName:string,  (required)        

    }

*/

const register = async (req, res, next) => {

    try {

        validateRegisterData(req.body)


 

        const { user } = await registerService(req.body);


 

        return res.status(200).json({ message: "User registered successfully", success: true });

    } catch (error) {

        next(error);

    }


 

}



 

/**  

    @route POST/api/v1/auth/login

    @description Login user

    @body {

        email:string,  (required)

        password:string,  (required)

    }

*/

const login = async (req, res, next) => {

    try {

        validateLoginData(req.body);


 

        const { email, password } = req.body;


 

        const { user, refreshToken, accessToken } = await loginService(email, password);


 

        return res.status(200).json({ message: "Login successfull", success: true, user, accessToken, refreshToken });

    } catch (error) {


 

        next(error);

    }


 

}


 

/**  

    @route POST/api/v1/auth/logout

    @description Logout user

*/

const logout = async (req, res, next) => {

    try {


 

        const userId = req.user.id;

        await logoutService(userId);


 

        return res.status(200).json({ message: "Logout successfull", success: true });

    } catch (error) {


 

        next(error);

    }


 

}




 

/**  

    @route GET/api/v1/auth/

    @description Get logged in user

    @params id(string)

*/

const get = async (req, res, next) => {

    try {

        const id = req.user.id;


 

        const { user } = await getUserService(id);

        return res.status(200).json({ data: user, success: true })

    } catch (error) {


 

        next(error);

    }

}



 

/**  

    @route POST/api/v1/auth/refreshToken

    @description Refresh token  

    @body {

        refreshToken:string,  (required)

    }

*/

const refreshAccessToken = async (req, res, next) => {

    try {


 

        const decoded = await refreshTokenPayload(req.body.refreshToken);

        console.log("decoded = ", decoded)

        const { user, refreshToken, accessToken } = await refreshAccessTokenService(decoded.id);



 

        return res.status(200).json({ message: "Refresh token generated successfully", success: true, accessToken, refreshToken });


 

    } catch (error) {

        next(error);

    }

}




 

module.exports = { register, login, get, refreshAccessToken, logout }

