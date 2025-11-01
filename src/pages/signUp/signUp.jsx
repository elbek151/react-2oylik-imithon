import React from 'react';
import './signup.css';
import tele from '../../assets/tele.svg'; 

const SignUp = () => {
  return (
    <div>
      <div className='container'>
<div className="royxatdan-otish">
      <div className="chap-qism">
        <img src={tele} alt="rasm" className="rasm" />
      </div>
      <div className="ong-qism">
        <h2 className="sarlavha">Create an account</h2>
        <p className="kichik-matn">Enter your details below</p>
        <form className="forma">
          <input type="text" placeholder="Name" className="kiritish" />
          <input type="text" placeholder="Email or Phone Number" className="kiritish" />
          <input type="password" placeholder="Password" className="kiritish" />
         
        </form>
        <p className="past-matn">
          Already have account? <a href="/login" className="kirish-link">Log in</a>
        </p>
      </div>
    </div>
      </div>
    </div>
  );
};

export default SignUp;
