import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import Menu from './pages/Menu';
import About from './pages/About';
import BookingPage from './pages/BookingPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Nav />
      
      {/* Brand banner displayed consistently beneath navigation */}
      <section className="hero-banner">
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>
      </section>

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/booking" element={<BookingPage />} />
      </Routes>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;