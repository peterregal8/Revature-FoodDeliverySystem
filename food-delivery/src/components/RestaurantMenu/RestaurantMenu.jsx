import { useEffect, useState } from "react";
import { getDishesByRestaurantId } from "../../services/DishesService";
import { Link } from 'react-router-dom';
import "./RestaurantMenu.css"

function RestaurantMenuCard(props) {
    const dish = props.dish;

    return (
        <div className="dish-card">
            <img src={dish.imageUrl}></img>
            <Link to={`/dishes/${dish.id}`}>
                <h3>{dish.name}</h3>
                <p>{dish.category} · {dish.cuisine} · ${dish.price.toFixed(2)}</p>
                <p>{dish.calories} calories {dish.vegetarian && "· Vegetarian"} {dish.gluten_free && "· Gluten-Free"}</p>
            </Link>
        </div>
    );
}

function RestaurantMenu() {

    const [dishes, setDishes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const loadDishes = async () => {
        try {
            setLoading(true);
            let data = await getDishesByRestaurantId(1);
            setDishes(data || []);
            console.log(data);
            setLoading(false);
        } catch (error) {
            console.log("Error fetching dishes: " + error.message);
            setError(true);
        }
    }

    useEffect(() => {
        loadDishes();
    }, []);

    return (
        <div>
            <h2>Restaurant Menu</h2>
            <div>
                {loading && <h3>Loading...</h3>}
                {error && <h3>An error occurred while getting dishes</h3>}
                {!loading && dishes.length === 0 && <h3>No dishes found</h3>}
                {dishes.map((dish) => <RestaurantMenuCard dish={dish}/>)}
            </div>

        </div>
    );
}

export default RestaurantMenu;