import "./Our.css";

import gamepad from "../../assets/gamepad.svg";
import keyboard from "../../assets/keyboard.svg";
import samsung2 from "../../assets/samsung2.svg";
import butsa from "../../assets/butsa.svg";
import new2 from "../../assets/new2.svg";

const monthProducts = [
  {
    id: 1,
    img: gamepad,
    discount: "-40%",
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    img: keyboard,
    discount: "-35%",
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    rating: 4,
    reviews: 75,
  },
  {
    id: 3,
    img: samsung2,
    discount: "-30%",
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    img: butsa,
    discount: "-25%",
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    rating: 4.5,
    reviews: 99,
  },
  
];

const Our = () => {
  return (
    <div>
      <div className="container">
        <div className="aloqa">
          <div className="sarlavha-qism">
            <h4 className="kichik-sarlavha">Bizning Mahsulotlar</h4>
            <h2 className="katta-sarlavha">Eng Mashhur Mahsulotlar</h2>
          </div>

          <div className="month-products">
            {monthProducts.map((m) => (
              <div key={m.id} className="mahsulot-karta">
                <span className="chegirma">{m.discount}</span>

                <img src={m.img} alt={m.name} className="mahsulot-rasm" />

                <h3 className="mahsulot-nom">{m.name}</h3>
                <div className="narxlar">
                  <span className="yangi-narx">${m.price}</span>
                  <span className="eski-narx">${m.oldPrice}</span>
                </div>

                <button className="korzinkaga-qoshish">Add to Cart</button>
              </div>
            ))}
          </div>

          <div className="barcha-tugma-quti">
            <button className="barcha-tugma">Barcha Mahsulotlarni Ko'rish</button>
          </div>
        </div>
        <img src={new2} alt="" />
      </div>
    </div>
  );
};

export default Our;
