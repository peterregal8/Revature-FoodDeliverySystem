// import logo from './logo.svg';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import RestaurantMenu from './components/RestaurantMenu/RestaurantMenu';
import Home from './components/Home/Home';
import DishDetails from './components/DishDetails/DishDetails';
import Restaurants from './components/Restaurants/Restaurants';
import NotFound from './components/NotFound/NotFound';


function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <Link to="/" className="brand">RevDash</Link>
        <nav className="nav-links">
          <Link to="/restaurants">Restaurants</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants/:restaurantId/dishes/:dishId" element={<DishDetails/>} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurants/:restaurantId" element={<RestaurantMenu />} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
