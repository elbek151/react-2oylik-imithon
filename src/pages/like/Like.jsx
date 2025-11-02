import './Like.css';

const Like = ({ likes }) => {
  return (
    <div className='container'>
<div className="likee">
        {likes.length === 0? (
        <h1>Loading....</h1>
      ) : (
        likes.map((item) => (
          <div key={item.id}>
            <img src={item.img} alt={item.name} />
            <span>{item.name}</span> ${item.price}
            <span>{item.rating}</span> ${item.reviews }
          </div>
          
        ))
        
      )}
      
</div>
    </div>
  );
};

export default Like;
