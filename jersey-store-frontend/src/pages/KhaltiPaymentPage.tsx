import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { paymentService } from '../services/api';
import { useCart } from '../context/CartContext';
import { Clock, Eye, EyeOff } from 'lucide-react';

const KhaltiPaymentPage: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { clearCart } = useCart();

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<'initial' | 'verifying' | 'failed'>('initial');
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState<string | null>(null);

    const orderId = location.state?.orderId;
    const pidx = searchParams.get('pidx');
    const totalAmount = location.state?.totalAmount || 1500;

    useEffect(() => {
        if (pidx) {
            handleVerification(pidx);
        }
    }, [pidx]);

    const handleVerification = async (pidx: string) => {
        setStatus('verifying');
        try {
            const response = await paymentService.verifyKhalti(pidx);
            if (response.data.status === 'Completed') {
                clearCart();
                navigate('/order-success');
            } else {
                setStatus('failed');
            }
        } catch (error) {
            console.error('Verification failed', error);
            setStatus('failed');
        }
    };

    const handleInitiate = async () => {
        if (!orderId) return;
        setLoading(true);
        setError(null);
        try {
            const response = await paymentService.initiateKhalti(orderId);
            if (response.data.payment_url) {
                window.location.href = response.data.payment_url;
            }
        } catch (error: any) {
            console.error('Initiation failed', error);
            console.log('Error details:', error.response?.data);
            const errorMessage = error.response?.data?.detail || error.response?.data?.error || 'Failed to initiate payment';
            setError(errorMessage);
            setLoading(false);
        }
    };

    if (status === 'verifying') {
        return (
            <div className="khalti-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'Roboto, sans-serif' }}>
                <div className="khalti-container">
                    <h2>Verifying Payment...</h2>
                    <p>Please wait while we confirm your transaction.</p>
                </div>
            </div>
        );
    }

    if (status === 'failed') {
        return (
            <div className="khalti-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'Roboto, sans-serif' }}>
                <div className="khalti-container" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: 'red' }}>Payment Failed</h2>
                    <p>Something went wrong. Please try again.</p>
                    <button className="cancel-link" onClick={() => navigate('/checkout')} style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
                        Return to Checkout
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="khalti-new-page" style={{ backgroundColor: '#f4f6f9', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: '"Inter", sans-serif', padding: '20px' }}>
            <div className="khalti-wrapper" style={{ display: 'flex', width: '100%', maxWidth: '1000px', gap: '40px', alignItems: 'flex-start' }}>

                {/* Left Column: Payment Details */}
                <div className="left-column" style={{ flex: 1 }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>Payment Details</h2>

                    <div className="warning-box" style={{ backgroundColor: '#fff8e1', border: '1px solid #ffe082', borderRadius: '4px', padding: '12px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px', fontSize: '14px', color: '#555' }}>
                        <Clock size={16} />
                        <span>This payment will expire on {new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>

                    <div className="billed-to" style={{ marginBottom: '30px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>Billed To:</h4>
                        <p style={{ margin: '0 0 5px', fontSize: '14px', color: '#666' }}>Test Bahadur</p>
                        <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>9800000001 , test@khalti.com</p>
                    </div>

                    <div className="amount-summary">
                        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>Amount Summary:</h4>
                        <div style={{ backgroundColor: 'white', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 15px', borderBottom: '1px solid #eee', fontSize: '14px', color: '#555' }}>
                                <span>Service Charge</span>
                                <span>Rs 0.00</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 15px', backgroundColor: '#e0e0e0', fontWeight: 'bold', fontSize: '14px', color: '#333' }}>
                                <span>Total Payable Amount</span>
                                <span>Rs {totalAmount.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="powered-by" style={{ marginTop: '60px' }}>
                        <p style={{ fontSize: '12px', color: '#d32f2f', fontWeight: 'bold', marginBottom: '5px', textTransform: 'uppercase' }}>PAYMENT POWERED BY</p>
                        <img src="https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/102017/untitled-1_16.png?itok=4U7l0I9y" alt="Khalti" style={{ height: '30px' }} />
                    </div>
                </div>

                {/* Right Column: Wallet Form */}
                <div className="right-column" style={{ flex: 1, backgroundColor: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '30px', color: '#333' }}>Pay via Khalti Wallet</h3>

                    {error && (
                        <div style={{ backgroundColor: '#fee2e2', color: '#ef4444', padding: '10px', borderRadius: '4px', marginBottom: '20px', fontSize: '13px' }}>
                            {error}
                        </div>
                    )}

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#666' }}>Enter Khalti ID</label>
                        <div style={{ display: 'flex', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ padding: '10px 15px', backgroundColor: '#f9f9f9', borderRight: '1px solid #ddd', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', color: '#333' }}>
                                <span>🇳🇵</span> Nepal
                            </div>
                            <div style={{ flex: 1, position: 'relative' }}>
                                <span style={{ position: 'absolute', top: '-8px', left: '10px', backgroundColor: 'white', padding: '0 5px', fontSize: '10px', color: '#999' }}>Khalti Mobile Number</span>
                                <input
                                    type="text"
                                    defaultValue="9800000001"
                                    style={{ width: '100%', border: 'none', padding: '12px 10px', fontSize: '14px', outline: 'none' }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '30px' }}>
                        <div style={{ position: 'relative', border: '1px solid #ddd', borderRadius: '4px' }}>
                            <span style={{ position: 'absolute', top: '-8px', left: '10px', backgroundColor: 'white', padding: '0 5px', fontSize: '10px', color: '#999' }}>Khalti Password / MPIN</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                defaultValue="1111"
                                style={{ width: '100%', border: 'none', padding: '12px 10px', fontSize: '14px', outline: 'none', borderRadius: '4px' }}
                            />
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#999' }}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleInitiate}
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '12px',
                            backgroundColor: '#e0e0e0',
                            color: '#757575',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            marginBottom: '20px'
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#5C2D91'; e.currentTarget.style.color = 'white'; }}
                        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#e0e0e0'; e.currentTarget.style.color = '#757575'; }}
                    >
                        {loading ? 'Processing...' : 'Submit'}
                    </button>

                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <a href="#" style={{ fontSize: '13px', color: '#666', textDecoration: 'none' }}>
                            Forgot your password? <span style={{ color: '#d32f2f', fontWeight: 'bold' }}>Reset Password</span>
                        </a>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <button
                            onClick={() => navigate('/checkout')}
                            style={{ background: 'none', border: 'none', color: '#666', fontSize: '14px', cursor: 'pointer' }}
                        >
                            Cancel Payment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KhaltiPaymentPage;
