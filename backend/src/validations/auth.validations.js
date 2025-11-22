
// const registerSchema = z.object({

//     fullName: z.string().min(3, "Name must be at least 3 characters long"),

//     password: z.string().min(6, "Password must be atleast 6 characters long"),

//     email: z.string().email("Invalid email"),

//     isArtist: z.boolean().optional(),

//     bio: z.string().optional(),

//     portfolio: z.string().optional()

// })



 

const validateRegisterData = (data) => {

    const nameRegex = /^(?![\s.]+$)[A-Za-z\s.]{3,}$/

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const errors = {};


 

    if (!data.fullName) errors.fullName = "Name is required";

    if (!data.email) errors.email = "Email is required";

    if (!data.password) errors.password = "Password is required";


 

    Object.keys(data).forEach((key) => {


 

        console.log(data.email)

        switch (key) {

            case "fullName":

                if (data.fullName.trim() === "") {

                    errors.fullName = "Name is required";

                } else if (!nameRegex.test(data.fullName)) {

                    errors.fullName = "Name must be of atleast 3 characters long"

                }

                break;


 

            case "password":

                if (data.password.trim() === "") {

                    errors.password = "Password is required";

                } else if (!passwordRegex.test(data.password)) {

                    errors.password = "Password must contain atleast 1 capital letter, 1 lower case letter, 1 special symbol and 1 number and must have a length of atleast 6"

                }

                break;


 

            case "email":

                if (data.email.trim() === "") {

                    errors.email = "Email is required";

                } else if (!emailRegex.test(data.email)) {

                    errors.email = "Invalid email"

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



 

const validateLoginData = (data) => {

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const errors = {};


 

    if (!data.password) errors.fullName = "Password is required";

    if (!data.email) errors.email = "Email is required";


 

    Object.keys(data).forEach((key) => {


 

        console.log(data.email)

        switch (key) {

            case "password":

                if (data.password.trim() === "") {

                    errors.password = "Password is required";

                }

                // else if (!passwordRegex.test(data.password)) {

                //     errors.password = "Password must contain atleast 1 capital letter, 1 lower case letter, 1 special symbol and 1 number and must have a length of atleast 6"

                // }

                break;


 

            case "email":

                if (data.email.trim() === "") {

                    errors.email = "Email is required";

                } else if (!emailRegex.test(data.email)) {

                    errors.email = "Invalid email"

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



 

module.exports = { validateRegisterData, validateLoginData };