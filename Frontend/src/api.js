import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const getUsers = () => axios.get(`${BASE_URL}/users`);

export const getUser = (id) => axios.get(`${BASE_URL}/users/${id}`);

export const createUser = (data) => axios.post(`${BASE_URL}/users`, data);

export const updateUser = (id, data) =>
  axios.put(`${BASE_URL}/users/${id}`, data);

export const deleteUser = (id) => axios.delete(`${BASE_URL}/users/${id}`);
