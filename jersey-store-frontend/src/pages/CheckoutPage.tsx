import React, { useState } from 'react';
import { ArrowLeft, MapPin, Edit2, Lock, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/api';
import { useNavigate } from 'react-router-dom';

interface CheckoutPageProps {
    onBack: () => void;
    onPlaceOrder: (method: string) => void; // Kept for compatibility, but logic moves here
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBack }) => {
    const { cart, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const shipping = 150;
    const total = cartTotal + shipping;
    const [paymentMethod, setPaymentMethod] = useState('khalti');
    const [loading, setLoading] = useState(false);

    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            const orderData = {
                total_amount: total,
                payment_method: paymentMethod,
                items: cart.map(item => ({
                    product: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            };

            const response = await orderService.create(orderData);
            const orderId = response.data.id;

            if (paymentMethod === 'khalti') {
                // Navigate to Khalti payment with order ID
                navigate('/payment/khalti', { state: { orderId, totalAmount: total } });
            } else {
                // COD or Card (mock success)
                clearCart();
                navigate('/order-success');
            }
        } catch (error) {
            console.error('Failed to create order', error);
            alert('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <header className="checkout-header">
                <button className="icon-button" onClick={onBack}>
                    <ArrowLeft size={24} />
                </button>
                <h1>Checkout</h1>
                <div className="header-spacer" />
            </header>

            <div className="checkout-steps">
                <div className="step active">
                    <div className="step-circle"><Check size={14} /></div>
                    <span>Shipping</span>
                </div>
                <div className="step-line active" />
                <div className="step active">
                    <div className="step-circle"><Check size={14} /></div>
                    <span>Payment</span>
                </div>
                <div className="step-line" />
                <div className="step">
                    <div className="step-circle">3</div>
                    <span>Review</span>
                </div>
            </div>

            <div className="checkout-content">
                <section className="shipping-section">
                    <div className="section-header">
                        <h2>Shipping Address</h2>
                        <button className="change-link">Change</button>
                    </div>
                    <div className="address-card">
                        <div className="address-icon">
                            <MapPin size={20} fill="#2563eb" color="white" />
                        </div>
                        <div className="address-details">
                            <h3>{user?.username || 'Guest User'}</h3>
                            <p className="phone">+977 9865505507</p>
                            <p className="address-text">Sinamangal</p>
                        </div>
                        <button className="edit-btn"><Edit2 size={16} /></button>
                    </div>
                </section>

                <section className="payment-section">
                    <h2>Payment Method</h2>
                    <div className="payment-options">
                        <label className={`payment-option ${paymentMethod === 'khalti' ? 'selected' : ''}`}>
                            <input type="radio" name="payment" checked={paymentMethod === 'khalti'} onChange={() => setPaymentMethod('khalti')} />
                            <div className="payment-logo esewa">K</div>
                            <div className="payment-info">
                                <span className="method-name">Pay with Khalti</span>
                                <span className="method-desc">Pay securely via digital wallet</span>
                            </div>
                        </label>
                    </div>
                    <div className="secure-note">
                        <Lock size={14} />
                        <span>Payments are SSL encrypted and secure</span>
                    </div>
                </section>

                <section className="order-items-preview">
                    <h2>Your Items</h2>
                    {cart.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="preview-item">
                            <img src={item.image} alt={item.name} />
                            <div className="preview-details">
                                <h4>{item.name}</h4>
                                <p>Size: {item.size} • Qty: {item.quantity}</p>
                                <span className="preview-price">NPR {item.price.toLocaleString()}</span>
                            </div>
                        </div>
                    ))}
                </section>

                <div className="checkout-summary">
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>NPR {cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="summary-row">
                        <span>Delivery Fee</span>
                        <span>NPR {shipping}</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax (13% VAT)</span>
                        <span>Included</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total Amount</span>
                        <span>NPR {total.toLocaleString()}</span>
                    </div>
                </div>
            </div>

            <div className="checkout-footer">
                <div className="total-display">
                    <span className="label">TOTAL</span>
                    <span className="value">NPR {total.toLocaleString()}</span>
                </div>
                <button className="place-order-btn" onClick={handlePlaceOrder} disabled={loading}>
                    {loading ? 'Processing...' : 'Place Order'} <span>→</span>
                </button>
            </div>
        </div>
    );
};

export default CheckoutPage;
