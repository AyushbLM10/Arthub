const Art = require("../models/art.model");


 

const artService = {};


 

artService.addArt = async (artData) => {

    const newArt = await Art.create(artData);


 

    return newArt;

}


 

artService.getArt = async (id) => {

    const art = await Art.findOne({ _id: id, isDeleted: false }).select({

        title: 1, _id: 1, artist: 1, price: 1, quantity: 1, images: 1, artStyle: 1

    }).populate({

        path: "artist",

        select: { fullName: 1, bio: 1, profilePhoto: 1, _id: 0 }

    });


 

    if (!art) {

        const err = new Error("Not found");

        err.status = 404;

        throw err;

    }

    return art;

}


 

artService.deleteArt = async (id, artistId) => {

    const art = await Art.findOne({ _id: id, isDeleted: false });


 

    // console.log("deleteart = ", art, artistId)


 

    if (!art || !art.artist.equals(artistId)) {

        const err = new Error("Not found");

        err.status = 404;

        throw err;

    }



 

    await Art.findByIdAndUpdate(id, { isDeleted: true });

    return null;

}


 

artService.updateArt = async (id, artistId, data) => {

    const art = await Art.findOne({ _id: id, isDeleted: false });


 

    if (!art || !art.artist.equals(artistId)) {

        const err = new Error("Not found");

        err.status = 404;

        throw err;

    }



 

    const updatedArt = await Art.findByIdAndUpdate(id, data);

    return updatedArt;

}


 

artService.getAllArt = async () => {

    const arts = await Art.find({ isDeleted: false, quantity: { $gt: 0 } }).select({

        title: 1, description: 1, _id: 1, artist: 1, price: 1, quantity: 1, images: 1, artStyle: 1

    }).populate({

        path: "artist",

        select: { fullName: 1, bio: 1, profilePhoto: 1, _id: 0 }

    });

    return arts;

}


 

/**

 * **URL:** `/artworks/search`


 

- **Method:** GET


 

- **Description:** Allows buyers to search for artwork on Arthub.


 

- **Query Parameters:**


 

- `q`: Search query


 

- `medium`: Artwork medium


 

- `style`: Artwork style


 

- `price_min`: Minimum price


 

- `price_max`: Maximum price


 

- **Response:**


 

- 200 OK


 

```json


 

{


 

"artworks": [


 

{


 

"title": "Artwork Title",


 

"artist": "Artist Name",


 

"description": "Artwork description...",


 

"price": 100,


 

"image": "<base64_encoded_image>",


 

"medium": "Oil on Canvas",


 

"style": "Impressionism"


 

},


 

// More artwork objects...


 

]


 

}

 */


 

artService.search = async (query) => {

    const { q, artStyle, price_min, price_max } = query;


 

    const filter = {};


 

    if (q) {

        filter.$or = [

            {

                title: { $regex: q, $options: "i" }

            },

            {

                description: { $regex: q, $options: "i" }

            }

        ]

    }


 

    if (artStyle) {

        filter.artStyle = { $regex: artStyle, $options: "i" }

    }


 

    if (price_max || price_min) {

        filter.price = {};


 

        if (price_min) {

            filter.price.$gte = Number(price_min);

        }


 

        if (price_max) {

            filter.price.$lte = Number(price_max);

        }

    }


 

    const arts = await Art.find(filter).sort({ createdAt: -1 });

    console.log("SEARCH RESULT = ", arts);


 

    return arts

}






 

module.exports = artService




