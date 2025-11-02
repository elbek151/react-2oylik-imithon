import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Home from './pages/home/Home';
import About from './pages/about/About';
import SignUp from './pages/signUp/signUp';
import Contact from './pages/contact/Contact';
import Like from './pages/like/Like';
import Korzinka from './pages/korzinka/Korzinka';

function App() {
  const [likes, setLikes] = useState([]);
  const [korzinka, setKorzinka] = useState([]);

  const addLike = (item) => {
    if (!likes.some(like => like.id === item.id)) {
      setLikes([...likes, item]);
    }
  };

  const addToKorzinka = (item) => {
    if (!korzinka.some(k => k.id === item.id)) {
      setKorzinka([...korzinka, item]);
    }
  };

  return (
    <div>
      <Navbar likesCount={likes.length} korzinkaCount={korzinka.length} />

      <Routes>
        <Route path="/" element={<Home addLike={addLike} addToKorzinka={addToKorzinka} />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/like" element={<Like likes={likes} />} />
        <Route path="/korzinka" element={<Korzinka korzinka={korzinka} />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
