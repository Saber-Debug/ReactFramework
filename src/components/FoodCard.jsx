import React, { useState } from 'react';

function FoodCard(props) {
  const [isOrdered, setIsOrdered] = useState(false);

  const handleOrder = () => {
    if (isOrdered) return;
    
    setIsOrdered(true);
    
    setTimeout(() => {
      setIsOrdered(false);
    }, 2000);
  };

  return (
    <div className="card h-100 food-card-premium shadow-sm">
      <div className="food-img-container">
        <img 
          src={props.image} 
          alt={props.name} 
          className="card-img-top food-img-zoom" 
          style={{ height: '200px', objectFit: 'cover' }} 
        />
      </div>
      <div className="card-body d-flex flex-column text-start p-4">
        <h5 className="card-title fw-bold text-dark mb-2">{props.name}</h5>
        <p className="card-text text-muted mb-0 small">{props.type}</p>
        <div className="d-flex justify-content-between align-items-center mt-auto pt-4">
          <span className="text-dark fw-bold fs-5">฿{props.price}</span>
          
          <button 
            className={`btn-premium ${isOrdered ? 'ordered' : ''}`}
            onClick={handleOrder}
          >
            {isOrdered ? (
              <span className="success-icon-pop">✓ สั่งอาหารสำเร็จ</span>
            ) : (
              'สั่งอาหาร'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;