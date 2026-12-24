import { useEffect, useState } from "react";
import { getRestaurantById } from "../../services/RestaurantService";
import { getDishesByRestaurantId } from "../../services/DishService";
import { Link, useParams } from 'react-router-dom';
import "./RestaurantMenu.css"

function RestaurantInfoCard(props) {
    const restaurant = props.restaurant;

    return (
        <div className="restaurant-card">
            <img src={restaurant.imageUrl} alt={restaurant.name} />
            <div className="restaurant-info">
                <h3>{restaurant.name}</h3>
                <p>{restaurant.cuisine} · {restaurant.city}, {restaurant.state}</p>
                <p>★ {restaurant.rating} · {'$'.repeat(restaurant.priceCategory)}</p>
            </div>
        </div>
    );
}

function DishCard(props) {
    const dish = props.dish;

    return (
        <div className="dish-card">
            <img src={dish.imageUrl}></img>
            <Link to={`/restaurants/${dish.restaurantId}/dishes/${dish.id}`}>
                <h3>{dish.name}</h3>
                <p>{dish.category.charAt(0).toUpperCase() + dish.category.slice(1)} · {dish.cuisine} · ${dish.price.toFixed(2)}</p>
                <p>{dish.calories} calories {dish.vegetarian && "· Vegetarian"} {dish.glutenFree && "· Gluten-Free"}</p>
            </Link>
        </div>
    );
}



function RestaurantMenu() {

    const { restaurantId } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [dishes, setDishes] = useState([]);
    const [loadingRestaurant, setLoadingRestuarant] = useState(false);
    const [loadingDishes, setLoadingDishes] = useState(false);
    const [errorRestaurant, setErrorRestaurant] = useState(false);
    const [errorDishes, setErrorDishes] = useState(false);

    const loadRestaurant = async () => {
        try {
            setLoadingRestuarant(true)
            const data = await getRestaurantById(restaurantId);
            setRestaurant(data);
        } catch (err) {
            console.error(err);
            setErrorRestaurant();
        } finally {
            setLoadingRestuarant(false);
        }
    };

    const loadDishes = async () => {
        try {
            setLoadingDishes(true);
            let data = await getDishesByRestaurantId(restaurantId);
            setDishes(data || []);
        } catch (error) {
            console.log("Error loading dishes: " + error.message);
            setErrorDishes(true);
        } finally {
            setLoadingDishes(false);
        }
    }

    useEffect(() => {
        loadRestaurant();
        loadDishes();
    }, []);

    return (
        <div>
            <h2>Restaurant Info</h2>
            {loadingRestaurant && <h3>Loading restaurant...</h3>}
            {errorRestaurant && <h3>An error occurred while loading restaurant</h3>}
            {!loadingRestaurant && restaurant == null && <h3>Restaurant not found</h3>}
            {restaurant && <RestaurantInfoCard restaurant={restaurant} />}
            <h2>Restaurant Menu</h2>
            <div>
                {loadingDishes && <h3>Loading dishes...</h3>}
                {errorDishes && <h3>An error occurred while getting dishes</h3>}
                {!loadingDishes && dishes.length === 0 && <h3>No dishes found</h3>}
                {dishes.map((dish) => <DishCard dish={dish} />)}
            </div>

        </div>
    );
}

export default RestaurantMenu;