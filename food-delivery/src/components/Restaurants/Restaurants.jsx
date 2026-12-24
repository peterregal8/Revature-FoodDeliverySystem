import { Link } from 'react-router-dom';
import './Restaurants.css';
import withRestaurantFilter from './withRestaurantFilter';

function Restaurants({ restaurants = [], loading = false, error = '' }) {
    
    return (
        <main className="restaurants">
            <h1>Restaurants List</h1>
            {loading && <p>Loading...</p>}
            {restaurants.length === 0 && (
                <p>No restaurants matched your selected filters.</p>
            )}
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

// Wrap Restaurants with the HOC so any route rendering <Restaurants /> gets filtering & sorting automatically
export default withRestaurantFilter(Restaurants);
