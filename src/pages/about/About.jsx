import React from 'react';
import './About.css';
import act from '../../assets/act.svg';
import qizla from '../../assets/qizla.svg';
import odam1 from '../../assets/odam1.svg';
import odam2 from '../../assets/odm2.svg';
import odam3 from '../../assets/odam3.svg';
import free from '../../assets/free.svg';


const About = () => {
  const jamoa = [
    {
      id: 1,
      rasm: odam1,
      ism: 'Tom Cruise',
      lavozim: 'Founder & Chairman',
    },
    {
      id: 2,
      rasm: odam2,
      ism: 'Emma Watson',
      lavozim: 'Managing Director',
    },
    {
      id: 3,
      rasm: odam3,
      ism: 'Will Smith',
      lavozim: 'Product Designer',
    },
  ];

  return (
    <div className="container">
      <div className="about">
        <h1>Home / About</h1>
      </div>

      <br />

      <div className="lop">
        <div className="info">
          <h1>Our Story</h1>
          <br /><br />
          <p>
            Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. 
            Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.
          </p>
        </div>
        <div className="img">
          <img className="qiz" src={qizla} alt="rasm" />
        </div>
      </div>

      <img src={act} alt="" />

      <br /><br />

      <h1 className="jamoa-sarlavha">Our Team</h1>

      <div className="jamoa-quti">
        {jamoa.map((odam) => (
          <div key={odam.id} className="jamoa-karta">
            <img src={odam.rasm} alt={odam.ism} className="jamoa-rasm" />
            <h3 className="jamoa-ism">{odam.ism}</h3>
            <p className="jamoa-lavozim">{odam.lavozim}</p>
          </div>
        ))}
      </div>
      <br /><br /><br /><br /><br /><br />
      <img src={free} alt="" />
    </div>
  );
};

export default About;
