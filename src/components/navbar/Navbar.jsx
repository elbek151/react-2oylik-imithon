import { Link } from 'react-router-dom';
import './Navbar.css';
import likeIcon from '../../assets/like.svg';
import korIcon from '../../assets/kor.svg';

const Navbar = ({ likesCount, korzinkaCount }) => {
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
          <input
            className="search-input"
            type="text"
            placeholder="What are you looking for?"
          />
          <Link to="/like">
            <div className="icon-wrap">
              <img className="im" src={likeIcon} alt="like" />
              <span>{likesCount}</span>
            </div>
          </Link>
          <Link to="/korzinka">
            <div className="icon-wrap">
              <img className="im" src={korIcon} alt="korzinka" />
              <span>{korzinkaCount}</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
