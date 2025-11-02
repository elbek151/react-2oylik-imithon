import NavbarImg from '../../components/navbarImg/NavbarImg';
import Month from '../../components/month/Month';
import Categories from '../../components/categories/Categories';
import Banner from '../../components/banner/Banner';
import Our from '../../components/our/Our';

const Home = ({ addLike, addToKorzinka }) => {
  return (
    <div className='container'>
      <NavbarImg />
      <Month addLike={addLike} addToKorzinka={addToKorzinka} />
      <Categories />
      <Banner />
      <Our />
    </div>
  );
};

export default Home;
