import React, { useEffect } from 'react';
import { Check, ShoppingBag, ArrowRight } from 'lucide-react';

interface OrderSuccessPageProps {
    onContinueShopping: () => void;
}

const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ onContinueShopping }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="success-page">
            <div className="success-card">
                <div className="success-icon-wrapper">
                    <div className="success-icon-circle">
                        <Check size={48} strokeWidth={3} />
                    </div>
                    <div className="confetti-piece p1"></div>
                    <div className="confetti-piece p2"></div>
                    <div className="confetti-piece p3"></div>
                    <div className="confetti-piece p4"></div>
                    <div className="confetti-piece p5"></div>
                </div>

                <h1 className="success-title">Order Placed!</h1>
                <p className="success-message">
                    Thank you for your purchase. Your order has been received and is being processed.
                </p>

                <div className="order-details-box">
                    <div className="detail-row">
                        <span>Order Number</span>
                        <strong>#JS-{Math.floor(100000 + Math.random() * 900000)}</strong>
                    </div>
                    <div className="detail-row">
                        <span>Date</span>
                        <strong>{new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</strong>
                    </div>
                    <div className="detail-row">
                        <span>Payment Method</span>
                        <strong>Khalti Wallet</strong>
                    </div>
                </div>

                <p className="email-note">
                    We've sent a confirmation email to <strong>hemrajjoshi3211@gmail.com</strong> with the order details.
                </p>

                <button className="continue-btn" onClick={onContinueShopping}>
                    <ShoppingBag size={20} />
                    Continue Shopping
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
