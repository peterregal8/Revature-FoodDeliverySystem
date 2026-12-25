import { useEffect, useState } from "react";
import { Link, useParams } from 'react-router-dom';
import { getRestaurantById } from "../../services/RestaurantService";
import { getDishesByRestaurantId } from "../../services/DishService";
import { UsdInput } from "../UsdInput/UsdInput";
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
    const [allDishes, setAllDishes] = useState([]);
    const [loadingRestaurant, setLoadingRestuarant] = useState(false);
    const [loadingDishes, setLoadingDishes] = useState(false);
    const [errorRestaurant, setErrorRestaurant] = useState(false);
    const [errorDishes, setErrorDishes] = useState(false);

    const [filteredDishes, setFilteredDishes] = useState([]);
    const [filters, setFilters] = useState({
        name: "",
        category: "",
        cuisine: "",
        minPrice: 0,
        maxPrice: 0,
        minCalories: 0,
        maxCalories: 0,
        isVegetarian: false,
        isGlutenFree: false
    })
    const [categories, setCategories] = useState([]);
    const [cuisines, setCuisines] = useState([]);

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
            setAllDishes(data || []);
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

    useEffect(() => {
        setCategories([...new Set(allDishes.map((dish) => dish.category))]);
        console.log(categories)
        setCuisines([...new Set(allDishes.map((dish) => dish.cuisine))]);
        let filteredList = [...allDishes];

        if (filters.name) {
            filteredList = filteredList.filter((dish) => dish.name.toLowerCase().includes(filters.name.toLowerCase()));
        }

        if (filters.category) {
            filteredList = filteredList.filter((dish) => dish.category === filters.category);
        }

        if (filters.cuisine) {
            filteredList = filteredList.filter((dish) => dish.cuisine === filters.cuisine);
        }

        if (filters.minPrice) {
            filteredList = filteredList.filter((dish) => dish.price >= filters.minPrice);
        }

        if (filters.maxPrice) {
            filteredList = filteredList.filter((dish) => dish.price <= filters.maxPrice);
        }

        if (filters.minCalories) {
            filteredList = filteredList.filter((dish) => dish.calories >= filters.minCalories);
        }

        if (filters.maxCalories) {
            filteredList = filteredList.filter((dish) => dish.calories <= filters.maxCalories);
        }

        if (filters.isVegetarian) {
            filteredList = filteredList.filter((dish) => dish.vegetarian);
        }

        if (filters.isGlutenFree) {
            filteredList = filteredList.filter((dish) => dish.gluten_free);
        }

        setFilteredDishes(filteredList);

    }, [allDishes, filters])

    return (
        <div>
            <h2>Restaurant Info</h2>
            {loadingRestaurant && <h3>Loading restaurant...</h3>}
            {errorRestaurant && <h3>An error occurred while loading restaurant</h3>}
            {!loadingRestaurant && restaurant == null && <h3>Restaurant not found</h3>}
            {restaurant && <RestaurantInfoCard restaurant={restaurant} />}
            <h2>Restaurant Menu</h2>
            <div>
                <input type="text" placeholder="Search by name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })}></input>
                <select value={filters.category} aria-label="Category" onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
                    <option value="" selected>All categories</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                    ))}
                </select>
                <select value={filters.cuisine} aria-label="Cuisine" onChange={(e) => setFilters({ ...filters, cuisine: e.target.value })}>
                    <option value="" selected>All cuisine</option>
                    {cuisines.map((c) => (
                        <option key={c} value={c}>
                            {c.charAt(0).toUpperCase() + c.slice(1)}
                        </option>
                    ))}
                </select>
                <div>
                    <h4>Price</h4>
                    <span>More Than</span>
                    <UsdInput onChange={(val) => setFilters({...filters, minPrice: val})}></UsdInput>
                    <span>Less Than</span>
                    <UsdInput onChange={(val) => setFilters({...filters, maxPrice: val})}></UsdInput>
                </div>
                <div>
                    <h4>Calories</h4>
                    <span>More Than</span>
                    <input type="number" min={0} onChange={(e) => setFilters({...filters, minCalories: e.target.value})}></input>
                    <span>Less Than</span>
                    <input type="number" min={filters.minCalories} onChange={(e) => setFilters({...filters, maxCalories: e.target.value})}></input>
                </div>
                <div>
                    <input type="checkbox" onChange={(e) => setFilters({...filters, isVegetarian: e.target.checked})}></input>
                    <span>Vegetarian</span>
                </div>
                <div>
                    <input type="checkbox" onChange={(e) => setFilters({...filters, isGlutenFree: e.target.checked})}></input>
                    <span>Gluten-Free</span>
                </div>
            </div>
            <hr/>
            <div>
                {loadingDishes && <h3>Loading dishes...</h3>}
                {errorDishes && <h3>An error occurred while getting dishes</h3>}
                {!loadingDishes && filteredDishes.length === 0 && <h3>No dishes found</h3>}
                {filteredDishes.map((dish) => <DishCard dish={dish} />)}
            </div>

        </div>
    );
}

export default RestaurantMenu;