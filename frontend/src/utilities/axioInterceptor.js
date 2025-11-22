import axios from "axios";
import { getSessionStorageData, setSessionStorageData } from "./sessionStorageService";
const URL = "http://localhost:4000/api/v1"
const axiosAuth = axios.create({
    baseURL: URL,
    withCredentials: true
})
axiosAuth.interceptors.request.use((config) => {
    const accessToken = getSessionStorageData("accessToken");
    if (!accessToken) {
        throw new Error("Access token not found");
    }
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
})
axiosAuth.interceptors.response.use((res) => res, async (err) => {
    const originalReq = err.config;
    if (err.response?.status === 401 && !originalReq._retry) {
        originalReq._retry = true;
        const refreshToken = getSessionStorageData("refreshToken");
        try {
            const result = await axios.post(`${URL}/auth/refreshToken`, {
                refreshToken: refreshToken
            })
            console.log("AXIOS INTERCEPTOR REFRESH TOKEN = ", result)
            const newAccessToken = result.data.accessToken
            const newRefreshToken = result.data.refreshToken
            setSessionStorageData("accessToken", newAccessToken)
            setSessionStorageData("refreshToken", newRefreshToken)
            originalReq.headers["Authorization"] = `Bearer ${newAccessToken}`;
            return axiosAuth(originalReq);
        } catch (refreshTokenError) {
            console.error("REFRESH TOKEN ERROR : ", refreshTokenError);
            return Promise.reject(refreshTokenError);
        }
    }
    return Promise.reject(err);
})
export default axiosAuth;