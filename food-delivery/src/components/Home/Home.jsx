import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import { getFirstRestaurant } from '../../services/RestaurantService';

function Home() {
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadRestaurant = async () => {
            try {
                const data = await getFirstRestaurant();
                setRestaurant(data);
            } catch (err) {
                console.error(err);
                setError('Could not load the restaurant.');
            } finally {
                setLoading(false);
            }
        };
        loadRestaurant();
    }, []);

    return (
        <main className="home">
            <h1>Welcome to RevDash!</h1>
            <Link to="/restaurants">Browse all Restaurants</Link>

            <h2>Top Restaurant</h2>
            {loading && <p>Loading...</p>}
            {error && <p role="alert">{error}</p>}

            {restaurant && (
                <Link to={`/restaurants/${restaurant.id}`} className="restaurant-card">
                    <img src={restaurant.imageUrl} alt={restaurant.name} />
                    <div className="restaurant-info">
                        <h3>{restaurant.name}</h3>
                        <p>{restaurant.cuisine} · {restaurant.city}, {restaurant.state}</p>
                        <p>★ {restaurant.rating} · {'$'.repeat(restaurant.priceCategory)}</p>
                    </div>
                </Link>
            )}
        </main>
    );
}

export default Home;