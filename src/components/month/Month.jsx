import './Month.css';

import coat2 from '../../assets/coat2.svg';
import bag from '../../assets/bag.svg';
import cooler from '../../assets/cooler.svg';
import bookshelf from '../../assets/bookshelf.svg';
import your from '../../assets/your.svg';
import likeImg from '../../assets/like.svg'; 

const monthProducts = [
  {
    id: 1,
    img: coat2,
    name: 'The north coat',
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
  },
  {
    id: 2,
    img: bag,
    name: 'Gucci duffle bag',
    price: 960,
    oldPrice: 1160,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 3,
    img: cooler,
    name: 'RGB liquid CPU Cooler',
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 4,
    img: bookshelf,
    name: 'Small BookSelf',
    price: 360,
    oldPrice: null,
    rating: 5,
    reviews: 65,
  },
];

const Month = ({ addLike, addToKorzinka }) => {
  return (
    <div className="container">
      <div className="month-header">
        <h4 className="title">This Month</h4>
        <h2 className="subtitle">Best Selling Products</h2>
      </div>

      <div className="month-products">
        {monthProducts.map((item) => (
          <div key={item.id} className="month-card">
            <div className="like-wrap" onClick={() => addLike(item)}>
             <img src={likeImg} alt="like" className="month-like" />
            </div>

            <img src={item.img} alt={item.name} className="month-img" />

            <h3 className="month-name">{item.name}</h3>

            <div className="month-price">
              <span className="new">${item.price}</span>
              {item.oldPrice && <span className="old">${item.oldPrice}</span>}
            </div>

            <button
              className="month-cart-btn"
              onClick={() => addToKorzinka(item)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Month;
