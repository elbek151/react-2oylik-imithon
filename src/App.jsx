import './App.css';
import React from 'react';
import Navbar from './components/navbar/Navbar';
import Banner from './components/banner/Banner';
import Categories from './components/categories/Categories';
import Month from './components/month/Month';



function App() {
  return (
    <>
      <Navbar />
      <Banner />       
      <Categories />
      <Month/>
    </>
  );
}

export default App;
