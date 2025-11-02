import './Banner.css';
import gamepad from '../../assets/oyin.svg';
import keyboard from '../../assets/klaviatura.svg';
import chair from '../../assets/stul.svg';
import samsung from '../../assets/samsung.svg';
import like from '../../assets/like.svg'; 

const monthProducts = [
  {
    id: 1,
    img: gamepad,
    discount: '-40%',
    name: 'HAVIT HV-G92 Gamepad',
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    img: keyboard,
    discount: '-35%',
    name: 'AK-900 Wired Keyboard',
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
  },
  {
    id: 3,
    img: samsung,
    discount: '-30%',
    name: 'IPS LCD Gaming Monitor',
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    img: chair,
    discount: '-25%',
    name: 'S-Series Comfort Chair',
    price: 375,
    oldPrice: 400,
    rating: 4.5,
    reviews: 99,
  },
];

const Banner = () => {
  return (
    <div className="container">
      <div className="banner">
        <div className="banner-header">
          <h4 className="today">Today's</h4>
          <h2 className="flash">Flash Sales</h2>

          <div className="timer">
            <div>
              <span>Days</span>
              <h3>03</h3>
            </div>
            <div>
              <span>Hours</span>
              <h3>23</h3>
            </div>
            <div>
              <span>Minutes</span>
              <h3>19</h3>
            </div>
            <div>
              <span>Seconds</span>
              <h3>56</h3>
            </div>
          </div>
        </div>  

        <div className="product-list">
          {monthProducts.map((item) => (
            <div key={item.id} className="product-card">
              <div className="discount" onClick={() =>
                addKorinka(item)}>
                  {item.discount}</div>

              <img src={like} alt="like" className="month-like" />

              <img src={item.img} alt={item.name} className="month-img" />
              <h3 className="month-name">{item.name}</h3>

              <div className="month-price">
                <span className="new">${item.price}</span>
                <span className="new">${item.price}</span>
                   {item.oldPrice && <span className="old">${item.oldPrice}</span>}
              </div>

              <button className="month-cart-btn" onClick={() => addToKorzinka(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
        <img src="https://encryp
      ted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN1MxQpdnaeXnxFs5jCVLMh1XOkC5ZHuksBw&s" alt="" />
    </div>
  );
};

export default Banner;
