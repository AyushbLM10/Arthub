const validateArtData = (data) => {

    const errors = {};



 

    if (!data.title) errors.title = "Art title is required";

    if (!data.description) errors.description = "Description is required";

    if (!data.price) errors.price = "Price is required";

    if (!data.quantity) errors.quantity = "Quantity is required";



 

    Object.keys(data).forEach((key) => {


 

        switch (key) {

            case "title":

                if (data.title.trim() === "") {

                    errors.title = "Art title is required";

                } else if (data.title.length < 3) {

                    errors.title = "Title must be of length greater than 3"

                }

                break;


 

            case "description":

                if (data.description.trim() === "") {

                    errors.description = "Description is required";

                } else if (data.description.length < 100) {

                    errors.description = "Description must be of length greater than 100"

                }

                break;


 

            case "price":

                if (data.price <= 0) {

                    errors.price = "Price must be greater than 0";

                }

                break;


 

            case "quantity":

                if (data.quantity <= 0) {

                    errors.quantity = "Quantity must be greater than 0";

                }

                break;


 

            default: break

        }

    })



 

    if (Object.keys(errors).length > 0) {

        const err = new Error("Validation failed");

        err.errors = errors

        err.status = 400;

        throw err;

    }


 

}



 

const validateUpdateArtData = (data) => {

    const errors = {};


 

    Object.keys(data).forEach((key) => {


 

        switch (key) {

            case "title":

                if (data.title.trim() === "") {

                    errors.title = "Art title is required";

                } else if (data.name.length < 3) {

                    errors.title = "Title must be of length greater than 3"

                }

                break;


 

            case "description":

                if (data.description.trim() === "") {

                    errors.description = "Description is required";

                } else if (data.description.length < 100) {

                    errors.description = "Description must be of length greater than 100"

                }

                break;


 

            case "price":

                if (data.price <= 0) {

                    errors.price = "Price must be greater than 0";

                }

                break;


 

            case "quantity":

                if (data.quantity <= 0) {

                    errors.quantity = "Quantity must be greater than 0";

                }

                break;


 

            default: break

        }

    })



 

    if (Object.keys(errors).length > 0) {

        const err = new Error("Validation failed");

        err.errors = errors

        err.status = 400;

        throw err;

    }


 

}



 

module.exports = { validateArtData, validateUpdateArtData }