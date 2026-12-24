import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const getDishById = async (id) => {
    const response = await axios.get(`${API_URL}/dishes/${id}`);
    return response.data;
}

export const getDishesByRestaurantId = async (id) => {
    let response = await axios.get(`${API_URL}/dishes?restaurantId=${id}`);
    let result = response.data;
    return result;
}