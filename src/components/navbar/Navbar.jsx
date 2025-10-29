import React from 'react' 
import './Navbar.css';
import tel from '../../assets/tel.svg';

const Navbar = () => {
  return (
    <div className='container'>
      <div className='nav'>
        <h1>Exclusive</h1>
        <ul>
          <li>
            <a href="">Home</a>
          </li>
            <li>
            <a href="">Contact</a>
          </li>
            <li>
            <a href="">About</a>
          </li>
            <li>
            <a href="">Sign Up</a>
          </li>
        </ul>
      <div>
        <input type="text" placeholder='What are you looking for?' />
        <img className='im' src="https://cdn.freebiesupply.com/logos/large/2x/like-2-logo-black-and-white.png" alt="" />
        <img className='im' src="https://media.licdn.com/dms/image/v2/C560BAQF0D48SFQ9TBQ/company-logo_200_200/company-logo_200_200/0/1636452995521/korzinkauz_logo?e=2147483647&v=beta&t=MzSGG5R-Bekqt8PabJFFeu-Qrm_0-zqQevuExmHBOXU" alt="" />
      </div>
      </div>

<img className='tel' src={tel} alt="" />

    </div>
  );
}

export default Navbar;
