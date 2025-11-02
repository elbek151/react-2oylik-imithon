import './Korzinka.css';

const Korzinka = ({ korzinka }) => {
  return (
    <div className='container'>
    <div className="korzinka">
        {korzinka.length === 0? (
        <h1>Loading....</h1>
      ) : (
        korzinka.map((item) => (
          <div key={item.id} >
            <img src={item.img} alt={item.name}  />
            <span>{item.name}</span>${item.price} ${item.rating} ${item.reviews}
          </div>
        ))
      )}
    </div>
    </div>
  );
};

export default Korzinka;
