import axios from "axios";

const API_URL = 'http://localhost:3001';
export const TOKEN_STORAGE_KEY = "token";

export const loginUser = async({email, password}) => {
    const response = await axios.get(`${API_URL}/users`, {
        params: { email, password },
    });
    if (response.data.length === 0) {
    throw new Error("Invalid email or password");
  }

  return response.data[0];
};

export const getUser = async(user) => {
    let response = await axios.get(`${API_URL}/auth/me`, user);
    return response.data;
};

export const signUp = async(user) => {
    let response = await axios.post(`${API_URL}/users`, user);
    return response.data;
};