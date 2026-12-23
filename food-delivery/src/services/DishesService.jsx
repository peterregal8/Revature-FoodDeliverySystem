import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const getDishesByRestaurantId = async (id) => {
    let response = await axios.get(`${API_URL}/dishes`);
    let result = response.data;
    result = result.filter((dish) => dish.restaurant_id === id);
    return result;
}