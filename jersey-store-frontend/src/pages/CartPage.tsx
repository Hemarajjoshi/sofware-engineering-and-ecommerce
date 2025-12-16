import React from 'react';
import { Trash2, Plus, Minus, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartPageProps {
    onCheckout: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ onCheckout }) => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const shipping = 150;
    const total = cartTotal + shipping;

    return (
        <div className="cart-page">
            <header className="page-header">
                <h1>My Cart <span className="item-count">({cart.length})</span></h1>
                <button className="clear-btn" onClick={clearCart}>
                    <Trash2 size={16} /> Clear All
                </button>
            </header>

            <div className="cart-items">
                {cart.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="cart-item">
                        <img src={item.image} alt={item.name} className="item-image" />
                        <div className="item-details">
                            <div className="item-header">
                                <h3>{item.name}</h3>
                                <button className="delete-btn" onClick={() => removeFromCart(item.id)}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                            <p className="item-size">Size: {item.size}</p>
                            <div className="item-footer">
                                <span className="item-price">NPR {item.price}</span>
                                <div className="qty-control-small">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="plus-btn"><Plus size={14} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="promo-section">
                <h3>Promo Code</h3>
                <div className="promo-input-group">
                    <div className="input-with-icon">
                        <Tag size={18} className="tag-icon" />
                        <input type="text" placeholder="Enter voucher code" />
                    </div>
                    <button className="apply-btn">Apply</button>
                </div>
            </div>

            <div className="order-summary">
                <div className="summary-row">
                    <span>Subtotal</span>
                    <span className="amount">NPR {cartTotal}</span>
                </div>
                <div className="summary-row">
                    <span>Shipping Estimate</span>
                    <span className="amount">NPR {shipping}</span>
                </div>
                <div className="summary-row total">
                    <span>Total</span>
                    <span className="amount highlight">NPR {total}</span>
                </div>
            </div>

            <div className="cart-footer">
                <div className="total-display">
                    <span className="label">TOTAL PAYMENT</span>
                    <span className="value">NPR {total}</span>
                </div>
                <button className="checkout-btn" onClick={onCheckout}>
                    Checkout <span>→</span>
                </button>
            </div>
        </div>
    );
};

export default CartPage;
