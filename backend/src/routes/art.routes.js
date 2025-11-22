const express = require("express");

const artController = require("../controllers/art.controller");

const uploadMiddleware = require("../middlewares/multer.middleware");

const { authorize } = require("../middlewares/authorization.middleware");

const { isArtistMiddleware } = require("../middlewares/isArtist.middleware");



 

const router = express.Router();



 

/**  

    @route GET /api/v1/artworks/

    @description Get all artworks  

*/

router.get("/", artController.getAll);



 

/**  

    @route GET /api/v1/artworks/search?q=and&price_min=1000&price_max=2000&artStyle=impressionism

    @description Search arts  

*/

router.get("/search", artController.searchArts);


 

/**  

    @route POST /api/v1/artworks/

    @description Add new art  

    @body {

        // should be a form data

        images : array,

        name : string,

        description : string,

        price : number,

        quantity : number,

        artStyle : string

    }

*/

// max 5 images files upload

router.post("/", authorize, isArtistMiddleware, uploadMiddleware.array("images"), artController.addArt);



 

/**  

    @route GET /api/v1/artworks/:id

    @description Get a art  

*/

router.get("/:id", artController.getArt);



 

/**  

    @route DELETE /api/v1/artworks/:id

    @description Delete a art  

*/

router.delete("/:id", authorize, isArtistMiddleware, artController.deleteArt);



 

/**  

    @route PATCH /api/v1/artworks/:id

    @description Update art  

    @body {

        images : array,

        name : string,

        description : string,

        price : number,

        quantity : number,

        artStyle : string

    }

*/

router.patch("/:id", authorize, isArtistMiddleware, artController.updateArt);





 

module.exports = router;