export const setSessionStorageData = (key, data) => {
    sessionStorage.setItem(key, data);
}
export const getSessionStorageData = (key) => {
    return sessionStorage.getItem(key);
}
export const removeSessionStorageData = (key) => {
    sessionStorage.removeItem(key);
}