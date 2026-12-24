import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Restaurants.css';
import { getAllRestaurants } from "../../services/RestaurantService";


function Restaurants() {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    useEffect(() => {
            const getRestaurants = async () => {
                try {
                    const restaurants = await getAllRestaurants();
                    setRestaurants(restaurants || []);
                } catch (err) {
                    console.error(err);
                    setError('Could not load restaurants.');
                } finally {
                    setLoading(false);
                }
            };
            getRestaurants();
        }, []);

    return (
        <main className="restaurants">
            <h1>Restaurants List</h1>
            {loading && <p>Loading...</p>}
            {error && <p role="alert">{error}</p>}
            <div className='restaurants-grid'>
                {restaurants.map((restaurant) => (
                <Link key={restaurant.id} to={`/restaurants/${restaurant.id}`} className="restaurant-card">
                    <img src={restaurant.imageUrl} alt={restaurant.name} />
                    <h3>{restaurant.name}</h3>
                    <p>{restaurant.cuisine}</p>
                    <p>{restaurant.city}, {restaurant.state}</p>
                    <p>★ {restaurant.rating} · {'$'.repeat(restaurant.priceCategory)}</p>
                </Link>
            ))}
            </div>
        </main>
    );
}

export default Restaurants