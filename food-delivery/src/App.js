// import logo from './logo.svg';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import './App.css';
import Home from './components/Home/Home';
import DishDetails from './components/DishDetails/DishDetails';

function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <span className="brand">RevDash</span>
        <nav className="nav-links">
          <Link to="/">Home</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants/:restaurantId/dishes/:dishId" element={<DishDetails/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
