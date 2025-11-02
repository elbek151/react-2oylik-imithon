import './Categories.css';
import phones from '../../assets/phones.svg';
import computers from '../../assets/computers.svg';
import smart from '../../assets/smart.svg';
import camera from '../../assets/camera.svg';
import head from '../../assets/head.svg';
import game from '../../assets/game.svg';

const Categories = () => {
  return (
    <div className="container">
<div className="imglar">
  <img className='phone' src={phones} alt="" />
  <img className='computer' src={computers} alt="" />
  <img className='smart' src={smart} alt="" />
  <img className='camera' src={camera} alt="" />
  <img className='head' src={head} alt="" />
  <img className='game' src={game} alt="" />
</div>
    </div>
  );
};

export default Categories;
