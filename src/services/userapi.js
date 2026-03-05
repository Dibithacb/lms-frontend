import { apiClient } from "./axiosConfig";

export const getUsers=async()=>{
    const response=await apiClient.get("/")
    return response.data
}

export const getUserById=async(id)=>{
    const response=await apiClient.get(`/${id}`)
    return response.data
}

export const createUser=async (data) => {
    const response=await apiClient.post("/register",data)
    return response.data
}

export const loginUser=async (data) => {
    const response=await apiClient.post("/login",data)
    return response.data
}

export const checkUser=async () => {
    const response=await apiClient.get("/checkUser")
    return response
}