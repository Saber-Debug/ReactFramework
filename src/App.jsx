import React from 'react';
import './App.css';
import foods from './data/foods';
import FoodCard from './components/FoodCard';

function App() {
  return (
    <div className="food-app-wrapper container py-5 text-center">
      <h1 className="display-5 text-dark fw-bold mb-3">🌊 SeaFood GoodLife</h1>
      <p className="fs-5 text-muted mb-5">รวมเมนูอาหารทะเลจานโปรดของคุณ 🍽️</p>
      
      <div className="row g-4 justify-content-center">
        {foods.map((food) => (
          <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={food.id}>
            <FoodCard 
              name={food.name}
              type={food.type}
              price={food.price}
              image={food.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;