import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import fram from '../../assets/fram.svg';
import like from '../../assets/like.svg';
import kor from '../../assets/kor.svg';

const Navbar = () => {
  return (
    <div className="container">
<div className="nav">
  <ul className="ul">
    <h1 className="hp">Exclusive</h1>
    <Link to="/">Home</Link>
    <Link to="/contact">Contact</Link>
    <Link to="/about">About</Link>
    <Link to="/signup">Sign Up</Link>
  </ul>
  <div className="search-icons">
    <input className="search-input" type="text" placeholder="What are you looking for?" />
    <img className="im" src={like} alt="like" />
    <img className="im" src={kor} alt="cart" />
  </div>
</div>


<div className="asosiy-banner">
  <div className="banner-tekst">
    <img className="olma" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIkLr163j_uvRF2h03dYvbNhlllN8HETE-RA&s" alt="olma" />
    <p className="banner-yozuv">iPhone 14 Series</p>
    <h1 className="banner-sarlavha">Up to 10% off Voucher</h1>
    <button className="banner-tugma">
      Shop Now <span className="strelka">→</span>
    </button>
  </div>
  <div className="banner-rasm">
    <img src="https://www.apple.com/v/iphone-17-pro/c/images/overview/welcome/hero__bdntboqignj6_xlarge.jpg" alt="iphone" />
  </div>
</div>


    </div>
  );
};

export default Navbar;
