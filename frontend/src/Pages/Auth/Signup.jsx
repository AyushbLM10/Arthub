
import { Link } from "react-router-dom"
// import { useForm } from 'react-hook-form';
import { useState, useEffect } from "react";
// import axios from 'axios';

const Signup = () => {
    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
    });

    const [valid, setValid] = useState({
        email: false,
        username: false,
        password: false,
        confirmPassword: false,
        isButtonActive: false,
    });

    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");


    const handleChange = (e) => {
        const fieldName = e.target.name;
        const fieldValue = e.target.value;
        setFormData({ ...formData, [fieldName]: fieldValue });
        validateField(fieldName, fieldValue);
    };

    const validateField = (fieldName, fieldValue) => {
        let newErrors = { ...errors };
        let newValid = { ...valid };

        const mail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        const password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
        const usrn = /^[A-Z][a-zA-Z]{3,}$/

        switch (fieldName) {
            case "username": {
                if (fieldValue === '') {
                    newErrors.username = "Username is required";
                    newValid.username = false;
                } else if (fieldValue.length < 3) {
                    newErrors.username = "Username must contain more than 3 characters";
                    newValid.username = false;
                } else if (!usrn.test(fieldValue)) {
                    newErrors.username = "Username should start with a capital letter";
                    newValid.username = false;
                } else {
                    newErrors.username = "";
                    newValid.username = true;
                }
                break;
            }
            case "password": {
                if (fieldValue === '') {
                    newErrors.password = "Password is required";
                    newValid.password = false;
                } else if (!password.test(fieldValue)) {
                    newErrors.password = "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character";
                    newValid.password = false;
                }
                else {
                    newErrors.password = "";
                    newValid.password = true;
                }
                break;
            }
            case "email": {
                if (fieldValue === '') {
                    newErrors.email = "Email is required";
                    newValid.email = false;
                }
                else if (!mail.test(fieldValue)) {
                    newErrors.email = "Please enter a valid email address";
                    newValid.email = false;
                } else {
                    newErrors.email = "";
                    newValid.email = true;
                }
                break;
            }
            case "confirmPassword": {
                console.log(fieldValue, formData)
                if (fieldValue === '') {
                    newErrors.confirmPassword = "Confirm Password is required";
                    newValid.confirmPassword = false;
                } else if (fieldValue !== formData.password) {
                    newErrors.confirmPassword = "Passwords do not match";
                    newValid.confirmPassword = false;
                } else {
                    newErrors.confirmPassword = "";
                    newValid.confirmPassword = true;
                }
                break;
            }
        }

        console.log(newValid)
        newValid.isButtonActive = newValid.username && newValid.password && newValid.email && newValid.confirmPassword;
        setErrors(newErrors);
        setValid(newValid);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // const res = axios.post("", formData);
            console.log("data", formData);
            setSuccessMsg(`Form Submitted Successfully`);
            setFormData({
                username: '',
                password: '',
                email: '',
                confirmPassword: '',
            })
            setErrors({
                username: '',
                password: '',
                email: '',
                confirmPassword: '',
            })
            setValid({
                username: false,
                password: false,
                email: false,
                confirmPassword: false,
                isButtonActive: false,
            })
        }
        catch (err) {
            console.log(err);
            setErrorMsg("Error Occurred");
        }
    }



    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-pink-100 dark:from-gray-900 dark:to-gray-800">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">
                    Sign up for <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">ArtHub</span>
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white" />
                        {errors.email && (
                            <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.email}</p>
                        )}

                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Enter your username"
                            value={formData.username}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white" />
                        {errors.username && (
                            <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.username}</p>
                        )}

                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white" />

                        {errors.password && (
                            <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.password}</p>
                        )}

                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white" />
                        {errors.confirmPassword && (
                            <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
                        )}

                    </div>

                    <div className="text-center">
                        <Link to='/login' className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 text-sm">
                            Already have an account? Login
                        </Link>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:ring-offset-2 transition duration-200"
                        disabled={!valid.isButtonActive}
                    >
                        Sign up
                    </button>
                </form>
                <div className="text-center">{successMsg && <span className="text-green-500 dark:text-green-400 text-sm mt-1">{successMsg}</span>}</div>
                <div className="text-center"></div>{errorMsg && <span className="text-red-500 dark:text-red-400 text-sm mt-1">{errorMsg}</span>}

            </div>
        </div>
    )
}
export default Signup