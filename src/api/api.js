// src/api/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// USER APIs
export const registerUser = (data) => API.post("/users/register", data);
export const loginUser = (data) => API.post("/users/login", data);
export const getAllUsers = () => API.get("/users");

// MESSAGE APIs
export const sendMessageApi = (data) => API.post("/messages", data);
export const getMessagesApi = (senderId, receiverId) =>
  API.get(`/messages/${senderId}/${receiverId}`);
