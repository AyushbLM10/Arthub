const artService = require("../services/art.service");

const cloudinaryFileUpload = require("../utilities/cloudinary_file_upload");

const { validateArtData, validateUpdateArtData } = require("../validations/art.validations");


 

const artController = {};


 

/**  

    @route GET /api/v1/artworks/

    @description Get all artworks  

*/

artController.getAll = async (req, res, next) => {

    try {


 

        const arts = await artService.getAllArt();


 

        res.status(200).json({ success: true, data: arts })


 

    } catch (error) {

        next(error);

    }

}



 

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



 

artController.addArt = async (req, res, next) => {

    try {

        console.log("artController.addArt=", req.body, req.files)

        validateArtData(req.body);


 

        let data = { ...req.body, artist: req.user.id }


 

        if (req.files) {

            // const uploadedImages = await cloudinaryFileUpload(req.files,"arthub/arts/");

            // data.images = uploadedImages;

            // console.log("uploadedImages = ",uploadedImages)


 

            const images = req.files.map((file) => file.path);

            data.images = images;


 

            console.log(images, data);

        }


 

        const createdArt = await artService.addArt(data);


 

        res.status(201).json({ success: true, data: createdArt })


 

    } catch (error) {

        next(error);

    }

}




 

/**  

    @route GET /api/v1/artworks/:id

    @description Get a art  

*/

artController.getArt = async (req, res, next) => {

    try {


 

        const id = req.params.id;


 

        const art = await artService.getArt(id);


 

        res.status(201).json({ success: true, data: art })


 

    } catch (error) {

        next(error);

    }

}




 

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

artController.updateArt = async (req, res, next) => {

    try {

        const id = req.params.id;

        const artistId = req.user.id;

        validateUpdateArtData(req.body);


 

        const data = { ...req.body }


 

        const updatedArt = await artService.updateArt(id, artistId, data);


 

        res.status(201).json({ success: true, data: updatedArt })


 

    } catch (error) {

        next(error);

    }

}



 

/**  

    @route DELETE /api/v1/artworks/:id

    @description Delete a art  

*/

artController.deleteArt = async (req, res, next) => {

    try {


 

        const id = req.params.id;

        const userId = req.user.id;


 

        const art = await artService.deleteArt(id, userId);


 

        res.status(201).json({ success: true, message: "Deleted art successfully" })

    } catch (error) {

        next(error);

    }

}



 

/**  

    @route GET /api/v1/artworks/search?q=and&price_min=1000&price_max=2000&artStyle=impressionism

    @description Search arts  

*/

artController.searchArts = async (req, res, next) => {

    try {

        const query = req.query;

        // console.log("QUERY = ", query)

        const arts = await artService.search(query);


 

        res.status(200).json({

            success: true,

            count: arts.length,

            data: arts

        })

    } catch (error) {

        next(error);

    }

}



 

module.exports = artController
