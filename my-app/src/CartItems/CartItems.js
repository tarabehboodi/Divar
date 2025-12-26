import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import "./CartItems.css";
import { dummyData } from '../dummyData/dummyData';


const CartItems = () => {

  const [cart, setCart] = useState([]);
  const navigate = useNavigate()


  useEffect(() => {
    setCart(dummyData);
  }, []);

  const handleCardClick = (id) =>{
    navigate(`/item/${id}`)
  }

  return (
    <div className="cards-wrapper">
      {cart.map((item, index) => (
        <div onClick={() => handleCardClick(index)} className="card" key={index}>

          <div className="card-img-container">
            <img
              src={item.data.images?.[0]}
              alt={item.data.title}
            />
          </div>

          <div className="card-body">
            <p className="card-title">{item.data.title}</p>

            <p className="card-price">
              {item.data.price?.value
                ? item.data.price.value + " تومان"
                : "قیمت ندارد"}
            </p>

            <div className="card-meta">
              <span>{item.data.city}</span>
              <span>{item.data.date}</span>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default CartItems;
