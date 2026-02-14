import React from 'react';
import CartItem from './CartItem';
import './Cart.css';

const Cart = ({ cartItems, onUpdateQuantity, onRemove, isOpen, onClose }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="cart-overlay" onClick={onClose}></div>}
      
      <div className={`cart ${isOpen ? 'cart-open' : ''}`}>
        <div className="cart-header">
          <div className="cart-title-section">
            <h2 className="cart-title">Shopping Cart</h2>
            {itemCount > 0 && (
              <span className="cart-count">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
            )}
          </div>
          <button className="cart-close" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="empty-icon">🛍️</div>
              <p className="empty-message">Your cart is empty</p>
              <p className="empty-submessage">Add items to get started</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={onUpdateQuantity}
                    onRemove={onRemove}
                  />
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <span className="total-label">Total</span>
                  <span className="total-amount">${total.toFixed(2)}</span>
                </div>
                <button className="checkout-btn">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
