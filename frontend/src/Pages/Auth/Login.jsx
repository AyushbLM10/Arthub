
import { Link } from "react-router-dom"
import { useState, useEffect } from "react";

const Login = () => {

    const [formdata, setFormData] = useState({
        email: "",
        password: ""
    });
    const [errors, setErrors] = useState({
        email: "",
        password: ""
    });
    const [valid, setValid] = useState({
        email: false,
        password: false,
        isButtonActive: false
    });
    const [successmsg, setSuccessMsg] = useState("");
    const [errMsg, setErrMsg] = useState("");
    const handleChange = (e) => {
        const fieldName = e.target.name;
        const fieldValue = e.target.value;
        setFormData({ ...formdata, [fieldName]: fieldValue });
        validateField(fieldName, fieldValue);
    }
    const validateField = (fieldName, fieldValue) => {
        let newErrs = { ...errors };
        let newValid = { ...valid };
        const mail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        const pass = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%&*?._])[A-Za-z0-9!@#$%&*?._]{8,15}$/
        switch (fieldName) {
            case "email": {
                if (fieldValue === '') {
                    newErrs.email = "Email is required";
                    newValid.email = false;
                }
                else if (!mail.test(fieldValue)) {
                    newErrs.email = "Please enter a valid email address";
                    newValid.email = false;
                }
                else {
                    newErrs.email = "";
                    newValid.email = true;
                }
                break;
            }
            case "password": {
                if (fieldValue === '') {
                    newErrs.password = "Password is required";
                    newValid.password = false;
                }
                else if (!pass.test(fieldValue)) {
                    newErrs.password = "Please enter a valid password";
                    newValid.password = false;
                }
                else {
                    newErrs.password = "";
                    newValid.password = true;
                }
                break;
            }
        }
        newValid.isButtonActive = newValid.email && newValid.password;
        setErrors(newErrs);
        setValid(newValid);
        //className="text-indigo-600 dark:text-indigo-400"
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            console.log("data", formdata);
            setSuccessMsg(`Form submitted successfully`);
            setFormData({ email: "", password: "" });
            setErrors({ email: "", password: "" });
            setValid({ email: false, password: false });
        }
        catch (err) {
            setErrMsg("Error Occured");
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-pink-100 dark:from-gray-900 dark:to-gray-800">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">
                    Login to <span className="text-md font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 text-transparent bg-clip-text ">ArtHub</span>
                </h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            value={formdata.email}
                            onChange={handleChange}
                            placeholder="Enter your registered email"
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"

                        /* {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: "Please enter a valid email address",
                            }
                        })} */
                        />
                        {errors.email && (
                            <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.email}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formdata.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                        /* {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters"
                            }
                        })} */
                        />
                        {errors.password && (
                            <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.password}</p>
                        )}
                    </div>
                    <div className="text-center">
                        <Link to='/signup' className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 text-sm">
                            Don't have an account? Sign up
                        </Link>
                    </div>
                    <div style={{ textAlign: "center" }}><button
                        type="submit"
                        // className="w-full bg-indigo-600 dark:bg-indigo-500 text-white py-2 px-4 rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:ring-offset-2 transition duration-200"
                        className="h-12 w-53  px-6 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white" sx={{ color: "white" }}
                        disabled={!valid.isButtonActive}
                    >
                        Login
                    </button></div>
                </form>
                <div className="text-center">{successmsg && (<span className="w-full text-center text-green-500 dark:text-green-400 text-sm mt-2">{successmsg}</span>)}</div>
                <div className="text-center">{errMsg && <span className="text-red-500 dark:text-red-400 text-sm mt-1">{errMsg}</span>}</div>
            </div>
        </div>
    )
}
export default Login