import React from 'react';
import './CartItem.css';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
        
        <div className="cart-item-controls">
          <div className="quantity-controls">
            <button 
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="quantity-btn"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="quantity-display">{item.quantity}</span>
            <button 
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="quantity-btn"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          
          <button 
            onClick={() => onRemove(item.id)}
            className="remove-btn"
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
