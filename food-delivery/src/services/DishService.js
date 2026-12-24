import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const getDishById = async (id) => {
    const response = await axios.get(`${API_URL}/dishes/${id}`);
    return response.data;
}