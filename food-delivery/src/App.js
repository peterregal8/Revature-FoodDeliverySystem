import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RestaurantMenu from './components/RestaurantMenu';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/restaurant-menu">Restaurant Menu</Link>
      </nav>
      <Routes>
        <Route path="/restaurant-menu" element={<RestaurantMenu />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
