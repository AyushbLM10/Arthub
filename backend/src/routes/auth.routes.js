

const express = require("express");

const authController = require("../controllers/auth.controller");

const { authorize } = require("../middlewares/authorization.middleware");


 

const router = express.Router();



 

/**  

    @route POST/api/v1/auth/register

    @description Register user

    @body {

        email:string,  (required)

        password:string,  (required)

        fullName:string,  (required)        

    }

*/

router.post("/register", authController.register);



 

/**  

    @route POST/api/v1/auth/login

    @description Login user

    @body {

        email:string,  (required)

        password:string,  (required)

    }

*/

router.post("/login", authController.login);




 

/**  

    @route POST/api/v1/auth/logout

    @description Logout user

*/

router.post("/logout", authController.logout);




 

/**  

    @route GET/api/v1/auth/

    @description Get logged in user

    @params id(string)

*/

router.get("/", authorize, authController.get);




 

/**  

    @route POST/api/v1/auth/refreshToken

    @description Refresh token  

    @body {

        refreshToken:string,  (required)

    }

*/

router.post("/refreshToken", authController.refreshAccessToken);



 

module.exports = router;