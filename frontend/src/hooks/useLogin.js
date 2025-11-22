import { useMutation } from "@tanstack/react-query"
import axios from "axios"

const URL = "http://localhost:4000/api/v1/login"

export const useLogin = () => {
    const { mutate: loginUser, isPending } = useMutation({
        mutationFn: async (data) => {
            try {
                // const res = await axios.post(URL, data);
                console.log("USELOGIN = ", data)
                throw new Error("Hello world")
                // console.log("res = ", res);
                // return res.data;
            } catch (error) {
                console.error("Login Error")
                throw new Error(error.message)
            }
        },
    })


    return { loginUser, isPending }
}
