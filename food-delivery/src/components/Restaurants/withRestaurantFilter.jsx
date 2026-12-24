import { useState, useEffect } from 'react';
import { getAllRestaurants } from '../../services/RestaurantService';

function withRestaurantFilter(WrappedComponent) {
  return function EnhancedRestaurantList(props) {
    // 1. Original master list from DB + visible filtered/sorted list in state
    const [allRestaurants, setAllRestaurants] = useState([]);
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // 2. Filter & sort control states
    const [selectedCuisine, setSelectedCuisine] = useState('');
    const [minRating, setMinRating] = useState('');
    const [selectedPrice, setSelectedPrice] = useState('');
    const [sortBy, setSortBy] = useState('');
    const [search, setSearch] = useState('');

    // Fetch from DB once on mount and populate both states
    useEffect(() => {
      const fetchRestaurants = async () => {
        try {
          const data = await getAllRestaurants();
          const list = Array.isArray(data) ? data : data?.data || [];
          setAllRestaurants(list);
          setRestaurants(list);
        } catch (err) {
          console.error(err);
          setError('Could not load restaurants.');
        } finally {
          setLoading(false);
        }
      };
      fetchRestaurants();
    }, []);

    // Update `restaurants` state whenever filters, sort option, or master data change
    useEffect(() => {
      let updatedList = [...allRestaurants];
      
      if (search) {
        updatedList = updatedList.filter((r) => (r.name.toLowerCase().includes(search.toLowerCase().trim())));
      }

      if (selectedCuisine) {
        updatedList = updatedList.filter((r) => r.cuisine === selectedCuisine);
      }

      if (minRating) {
        updatedList = updatedList.filter((r) => (r.rating) >= (minRating));
      }

      if (selectedPrice) {
        updatedList = updatedList.filter((r) => Number(r.priceCategory) === Number(selectedPrice));
      }

      if (sortBy === 'rating') {
        updatedList.sort((a, b) => (b.rating) - (a.rating));
      } 
      
      else if (sortBy === 'priceCategory') {
        updatedList.sort(
          (a, b) => Number(a.priceCategory) - Number(b.priceCategory)
        );
      }

      setRestaurants(updatedList);
    }, [allRestaurants, selectedCuisine, minRating, selectedPrice, sortBy, search]);

    const cuisines = [
      ...new Set(allRestaurants.map((r) => r.cuisine).filter(Boolean)),
    ];

    const handleReset = () => {
      setSelectedCuisine('');
      setMinRating('');
      setSelectedPrice('');
      setSortBy('');
      setSearch('');
      setRestaurants(allRestaurants);
    };

    return (
      <div>
          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            aria-label="Filter by Cuisine">

            <option value="">All Cuisines</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>

          <select
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            aria-label="Filter by Rating"
          >
            <option value="">All Ratings</option>
            <option value="4.5">4.5 ★ & Up</option>
            <option value="3.0">3.0 ★ & Up</option>
            <option value="1.5">1.5 ★ & Up</option>
          </select>

          <select
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(e.target.value)}
            label="Filter by Price"
          >
            <option value="">All Prices</option>
            <option value="1">$</option>
            <option value="2">$$</option>
            <option value="3">$$$</option>
            <option value="4">$$$$</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            label="Sort Restaurants"
          >
            <option value="">Sort By: Default</option>
            <option value="rating">Rating (High to Low)</option>
            <option value="priceCategory">Price (Low to High)</option>
          </select>

          <input 
          type='text' 
          placeholder='Search restaurants' 
          value = {search} 
          onChange={(e) => setSearch(e.target.value)}
          />

          <button type="button" onClick={handleReset}>
            Reset
          </button>

        {/* Pass the `restaurants` state array directly to WrappedComponent */}
        <WrappedComponent
          {...props}
          restaurants={restaurants}
          loading={loading}
          error={error}
        />
      </div>
    );
  };
}

export default withRestaurantFilter;
