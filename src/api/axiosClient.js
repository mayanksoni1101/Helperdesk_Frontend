import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",,
    headers: { "Content-Type": "application/json" },
    // Accept 2xx responses AND 302 (HttpStatus.FOUND) from this backend
    validateStatus: (status) => (status >= 200 && status < 300) || status === 302,
});

export const unwrap = (res) => {
    const body = res?.data;
    if (Array.isArray(body)) return body;
    if (Array.isArray(body?.data)) return body.data;
    if (Array.isArray(body?.data?.content)) return body.data.content;
    if (Array.isArray(body?.content)) return body.content;
    return body;
};

export const getErrorMessage = (err) => {
    const data = err?.response?.data;
    if (typeof data === "string") return data;
    return data?.message || data?.error || err.message || "Something went wrong";
};

export default api;
