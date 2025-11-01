import './App.css';
import React from 'react';
import Navbar from './components/navbar/Navbar';
import Banner from './components/banner/Banner';
import Categories from './components/categories/Categories';
import Month from './components/month/Month';
import { Routes, Route } from 'react-router-dom';
import About from './pages/about/About';
import SignUp from './pages/signUp/signUp';
import Contact from './pages/contact/Contact';
import Footer from './components/footer/Footer';


function App() {
  return (
    <>
      <Navbar />
      <Banner />       
      <Categories />
      <Month/>
      <Footer/>

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
