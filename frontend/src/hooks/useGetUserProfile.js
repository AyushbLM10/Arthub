import { useQuery } from "@tanstack/react-query"
import axiosAuth from "../utilities/axiosInterceptor"
export const useGetUserProfile = () => {
    const { data, isLoading, error, isError } = useQuery({
        queryKey: ["user-profile"],
        queryFn: async () => {
            const res = await axiosAuth.get("/auth");
            console.log("useGetUserProfile = ", res);
            return res.data;
        }
    })
    return { data, isError, isLoading, error }
} 