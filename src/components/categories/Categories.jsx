import React from 'react';
import './Categories.css';
import Pulit from '../../assets/pulit.svg';

const Categories = () => {
  return (
    <div className="container">
      <div className="catogure">
        <h1>Categories</h1>
        <div>
          <h2>Browse By Category</h2>
        </div>

        <div className="kategoriyalar">
          <div className="kategoriya">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUDJuFdZMDEepmohXqjGtNUyhPGcAyJpekDPHcafQ-u01cQiSzfW2yuBZKrEfkQ_dArQ8&usqp=CAU" alt="" className="kategoriyaRasm" />
            <div className="kategoriyaNomi">Phones</div>
          </div>

          <div className="kategoriya">
            <img src="https://t4.ftcdn.net/jpg/01/63/91/51/360_F_163915196_rpszYhZQ3iGWlh32rxFIEQs3iTROCmKu.jpg" alt="" className="kategoriyaRasm" />
            <div className="kategoriyaNomi">Computers</div>
          </div>

          <div className="kategoriya">
            <img src="https://www.shutterstock.com/image-vector/smartwatch-icon-isolated-on-white-260nw-1560163625.jpg" alt="" className="kategoriyaRasm" />
            <div className="kategoriyaNomi">SmartWatch</div>
          </div>

          <div className="kategoriya">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG5PIRaoH0WfE0Dz4OPOb5OwbCbhPNEpID2oWAVSbhxtvhewLXgBBBLJv70Sm_Q8UD59I&usqp=CAU" alt="" className="kategoriyaRasm" />
            <div className="kategoriyaNomi">Camera</div>
          </div>

          <div className="kategoriya">
            <img src="https://t4.ftcdn.net/jpg/01/84/20/37/360_F_184203749_Pimc2IoIxa0VuBKfKuh5fJDZeeF5PbHe.jpg" alt="" className="kategoriyaRasm" />
            <div className="kategoriyaNomi">HeadPhones</div>
          </div>

          <div className="kategoriya">
            <img className='kategoriyaRasm' src={Pulit} alt="" />
            <div className="kategoriyaNomi">Gaming</div>
          </div>
        </div>
      </div>
      <div className='chiziq'>
<h1>______________________________________________________________________________</h1>
      </div>
      <br /><br />  
    </div>
  );
};

export default Categories;
