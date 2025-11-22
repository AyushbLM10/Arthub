import { useMutation } from "@tanstack/react-query"
import { setSessionStorageData } from "../utilities/sessionStorageService"
import axios from "axios"

const URL = process.env.REACT_APP_API_URL
export const useLogin = () => {
    const { mutate: loginUser, isPending } = useMutation({
        mutationFn: async (data) => {
            try {
                console.log("USELOGIN = ", data)
                const res = await axios.post(`${URL}/auth/login`, data);
                console.log("Login Response = ", res);
                setSessionStorageData("accessToken", res.data.accessToken);
                setSessionStorageData("refreshToken", res.data.refreshToken);

                return res.data;
            } catch (error) {
                console.error("Login Error")
                throw new Error(error.response.data.message || "Login failed");
            }
        },
    })


    return { loginUser, isPending }
}
