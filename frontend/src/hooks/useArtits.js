import { useQuery } from "@tanstack/react-query"
// import axiosAuth from "../utilities/axiosInterceptor"
import axios from "axios";

const URL = process.env.REACT_APP_API_URL

export const useGetArts = () => {
    const { data, isLoading, error, isError } = useQuery({
        queryKey: ["artists"],
        queryFn: async () => {
            const res = await axios.get(`${URL}/artists`);
            console.log("useGetArts = ", res);
            return res.data;
        }
    })
    return { data, isError, isLoading, error }
} 