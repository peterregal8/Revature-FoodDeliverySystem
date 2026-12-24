import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import './DishDetails.css';
import { getDishById } from '../../services/DishService';
import NotFound from '../NotFound/NotFound';

function DishDetails() {
    const { restaurantId, dishId } = useParams();
    const [dish, setDish] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [notFound, setNotFound] = useState(false);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        const loadDish = async () => {
            try {
                const data = await getDishById(dishId);
                if (String(data.restaurantId) !== restaurantId) {
                    setNotFound(true);
                } else {
                    setDish(data);
                }
            } catch (err) {
                if (err.response?.status === 404) {
                    setNotFound(true);
                } else {
                    console.error(err);
                    setError('Could not load the dish.');
                }
            } finally {
                setLoading(false);
            }
        };
        loadDish();
    }, [restaurantId, dishId]);

    if (notFound) return <NotFound/>;

    return (
        <main className="dish-details">
            <Link to={`/restaurants/${restaurantId}`}>← Back to menu</Link>

            {loading && <p>Loading...</p>}
            {error && <p role="alert">{error}</p>}

            {dish && (
                <article className="dish-detail-card">
                    <img src={dish.imageUrl} alt={dish.name} />
                    <div className="dish-info">
                        <h1>{dish.name}</h1>
                        <p>{dish.description}</p>
                        <p>{dish.cuisine} · {dish.category} · {dish.calories} cal</p>
                        {(dish.vegetarian || dish.glutenFree) && (
                            <p className="dish-tags">
                                {dish.vegetarian && <span>Vegetarian</span>}
                                {dish.glutenFree && <span>Gluten-Free</span>}
                            </p>
                        )}
                        <p className="dish-price">${dish.price.toFixed(2)}</p>
                        {/* Adding to cart, not ready for this yet */}
                        {/* <button type="button" onClick={handleAddToCart}>Add to cart</button> */}
                        {/* <p role="status">{added && 'Added to cart.'}</p> */}
                    </div>
                </article>
            )}
        </main>
    );
}

export default DishDetails;