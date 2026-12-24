import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const getFirstRestaurant = async () => {
    const response = await axios.get(`${API_URL}/restaurants/1`);
    return response.data;
}

export const getRestaurantById = async (id) => {
    const response = await axios.get(`${API_URL}/restaurants/${id}`);
    return response.data;
}

export const getAllRestaurants = async() => {
    const response = await axios.get(`${API_URL}/restaurants`);
    return response.data;
}

