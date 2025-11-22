

const Art = require("../models/art.model");

const User = require("../models/user.model");


 

const sampleArtArray = [

    {

        title: "Sunset Overdrive",

        description: "A beautiful painting capturing the vibrant colors of the sunset over a serene lake, with intricate brushwork and attention to detail portraying reflections on the water surface, creating a calming and mesmerizing ambiance.", // >100 characters

        price: 1500,

        quantity: 2,

        images: [

            "https://example.com/images/sunset1.jpg",

            "https://example.com/images/sunset2.jpg"

        ],

        artStyle: "Impressionism",

        isDeleted: false

    },

    {

        title: "Abstract Thoughts",

        description: "An abstract piece filled with bold colors and unusual shapes, evoking thought and introspection. Perfect for modern interiors and spaces requiring a statement piece that sparks conversation.", // >100 characters

        price: 2500,

        quantity: 1,

        images: ["https://example.com/images/abstract1.jpg"],

        artStyle: "Abstract",

        isDeleted: false

    },

    {

        title: "Forest Serenity",

        description: "Captures the peaceful essence of a dense forest in spring. Detailed foliage, sunlight filtering through the trees, and gentle wildlife make this painting a journey into nature's tranquility.", // >100 characters

        price: 1800,

        quantity: 5,

        images: [

            "https://example.com/images/forest1.jpg",

            "https://example.com/images/forest2.jpg"

        ],

        artStyle: "Realism",

        isDeleted: false

    },

    {

        title: "Urban Chaos",

        description: "Depicts the fast-paced, chaotic energy of a bustling city. A mix of muted and vibrant tones, dynamic brushstrokes, and contrasting textures to highlight everyday urban life.", // >100 characters

        price: 2200,

        quantity: 3,

        images: ["https://example.com/images/urban1.jpg"],

        artStyle: "Expressionism",

        isDeleted: false

    }

];


 

const userData = [

    {

        fullName: "Alice Johnson",

        email: "alice.johnson@example.com",

        password: "Alice@123",

        isArtist: true,

        profilePhoto: "http://example.com/photo3.jpg",

        bio: "Painter and digital artist.",

        portfolio: "http://example.com/portfolio3",

        socialMediaLinks: {

            facebook: "http://facebook.com/alicejohnson",

            instagram: "http://instagram.com/alicejohnson",

            twitter: "http://twitter.com/alicejohnson",

            website: "http://alicejohnson.com"

        },

        isEmailVerified: true,

        refreshTokenVersion: 0,

        verificationUrl: "",

        verificationUrlValidity: null

    },

    {

        fullName: "Bob Williams",

        email: "bob.williams@example.com",

        password: "Bob@12345",

        isArtist: false,

        profilePhoto: "http://example.com/photo4.jpg",

        bio: "Music producer and DJ.",

        portfolio: "http://example.com/portfolio4",


 

        isEmailVerified: false,

        refreshTokenVersion: 1,

        verificationUrl: "http://example.com/verify/bob123",

        verificationUrlValidity: new Date(Date.now() + 48 * 60 * 60 * 1000) // 2 days

    },

    {

        fullName: "Catherine Lee",

        email: "catherine.lee@example.com",

        password: "CatLee@789",

        isArtist: true,

        profilePhoto: "",

        bio: "Freelance photographer and content creator.",

        portfolio: "http://example.com/portfolio5",

        socialMediaLinks: {

            facebook: "",

            instagram: "http://instagram.com/catherinelee",

            twitter: "",

            website: "http://catherinelee.com"

        },

        isEmailVerified: true,

        refreshTokenVersion: 2,

        verificationUrl: "",

        verificationUrlValidity: null

    }

];


 

const seedUserData = async () => {

    try {


 

        const userSeededData = [];


 

        for (let i = 0; i < userData.length; i++) {

            const res = await User.create(userData[i]);


 

            userSeededData.push(res);

        }


 

        // console.log("INSERTED DATA = ", userSeededData);


 

        const artists = userSeededData?.filter((user) => user.isArtist === true);


 

        const updatedArtsData = sampleArtArray?.map((art) => {

            const randomArtistInd = Math.floor(Math.random() * artists.length);


 

            return { ...art, artist: artists[randomArtistInd]._id };

        })


 

        // console.log("updatedArtsData = ", updatedArtsData)


 

        const artsSeededData = await Art.insertMany(updatedArtsData);


 

        // console.log("artsSeededData = ", artsSeededData)


 

        if (userSeededData.length === 0 || artsSeededData.length === 0) {

            const err = new Error("Error in seeding data");

            err.status = 500;

            throw err;

        }


 

    } catch (error) {

        console.error("SEED USER DATA : ", error)

    }

}



 

module.exports = seedUserData;