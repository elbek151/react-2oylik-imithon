import React from 'react'
import About from './pages/about/About';
import SignUp from './pages/signUp/signUp';
import Contact from './pages/contact/Contact';

const Home = () => {
  return (
    <div>
      <About/>
      <SignUp/>
      <Contact/>
    </div>
  );
}

export default Home;
