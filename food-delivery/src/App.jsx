import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import AuthContext from './context/AuthContext';
import RestaurantMenu from './components/RestaurantMenu/RestaurantMenu';
import Home from './components/Home/Home';
import DishDetails from './components/DishDetails/DishDetails';
import Restaurants from './components/Restaurants/Restaurants';
import Login from './components/Login/Login';
import SignUp from './components/SignUp/SignUp'
import NotFound from './components/NotFound/NotFound';
import { useContext } from 'react';


function App() {
  const {user, logout} = useContext(AuthContext);
  return (
    <BrowserRouter>
      <header className="navbar">
        <Link to="/" className="brand">RevDash</Link>
        <nav className="nav-links">
          <Link to="/restaurants">Restaurants</Link>
          {user ? (
            <button onClick={logout} className="logout-btn">
              Log Out
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </>
          )}
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants/:restaurantId/dishes/:dishId" element={<DishDetails/>} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurants/:restaurantId" element={<RestaurantMenu />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
