import React from 'react';
import './Footer.css';


const Footer = () => {
  return (
    <div className="oyoq">
      <div className="oyoq-ichida">
        <div className="bo‘lim">
          <h2 className="oyoq-sarlavha">Exclusive</h2>
          <p className="kichik-sarlavha">Subscribe</p>
          <p className="oyoq-matn">Get 10% off your first order</p>
          <div className="email-quti">
            <input type="email" placeholder="Enter your email" />
            <button>➤</button>
          </div>
        </div>

        <div className="bo‘lim">
          <h2 className="oyoq-sarlavha">Support</h2>
          <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>

        <div className="bo‘lim">
          <h2 className="oyoq-sarlavha">Account</h2>
          <p>My Account</p>
          <p>Login / Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        <div className="bo‘lim">
          <h2 className="oyoq-sarlavha">Quick Link</h2>
          <p>Privacy Policy</p>
          <p>Terms Of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>

        <div className="bo‘lim">
          <h2 className="oyoq-sarlavha">Download App</h2>
          <p className="oyoq-matn">Save $3 with App New User Only</p>
          <div className="ilovalar">
            <div className="playlar">
              <img className='gogle' src="https://e7.pngegg.com/pngimages/925/538/png-clipart-google-chrome-web-browser-computer-software-android-chrome-logo-sphere-thumbnail.png" alt="google" />
              <img className='appstore' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwxBQwTMnuDz1Sru_tPYUY23pWAc-aQ9e3MA&s" alt="appstore" />
            </div>
          </div>
        </div>
      </div>

      <div className="pastki-qism">
        <p>© Copyright Rimel 2022. All rights reserved</p>
      </div>
    </div>
  );
};

export default Footer;
