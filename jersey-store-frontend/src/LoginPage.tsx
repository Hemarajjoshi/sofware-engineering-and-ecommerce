import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff, Shirt } from 'lucide-react';
import formConfig from './form-config.json';
import { useAuth } from './context/AuthContext';

interface LoginPageProps {
    onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onBack }) => {
    const { login, register } = useAuth();
    const [activeTab, setActiveTab] = useState<'login' | 'signup'>('signup');
    const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});
    const [formData, setFormData] = useState<Record<string, string>>({});
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const togglePasswordVisibility = (fieldId: string) => {
        setShowPassword((prev) => ({
            ...prev,
            [fieldId]: !prev[fieldId],
        }));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (activeTab === 'login') {
            try {
                await login({ username: formData.username, password: formData.password });
                onBack();
            } catch (err) {
                setError('Invalid username or password');
            } finally {
                setLoading(false);
            }
        } else {
            try {
                await register({
                    username: formData.username,
                    email: formData.email,
                    password: formData.password
                });
                onBack();
            } catch (err) {
                setError('Registration failed. Please try again.');
            } finally {
                setLoading(false);
            }
        }
    };

    const fields = activeTab === 'login' ? formConfig.login : formConfig.signup;

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'mail': return <Mail size={20} className="input-icon-lucide" />;
            case 'lock': return <Lock size={20} className="input-icon-lucide" />;
            case 'user': return <User size={20} className="input-icon-lucide" />;
            default: return <Mail size={20} className="input-icon-lucide" />;
        }
    };

    return (
        <div className="login-page">
            <header className="login-header">
                <button className="icon-button" onClick={onBack} aria-label="Go back">
                    <ArrowLeft size={24} />
                </button>
                <button className="text-button">Need Help?</button>
            </header>

            <div className="login-container">
                <div className="login-icon-wrapper">
                    <div className="login-icon">
                        <Shirt size={32} strokeWidth={1.5} />
                    </div>
                </div>

                <h1 className="login-title">Get in the Game</h1>
                <p className="login-subtitle">
                    Join the largest jersey community in Nepal.
                </p>

                <div className="tab-container">
                    <button
                        className={`tab-button ${activeTab === 'login' ? 'active' : ''}`}
                        onClick={() => setActiveTab('login')}
                    >
                        Log In
                    </button>
                    <button
                        className={`tab-button ${activeTab === 'signup' ? 'active' : ''}`}
                        onClick={() => setActiveTab('signup')}
                    >
                        Sign Up
                    </button>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
                    {fields.map((field) => (
                        <div key={field.id} className="form-group">
                            <label htmlFor={field.id} className="form-label">
                                {field.label}
                            </label>
                            <div className="input-wrapper">
                                {getIcon(field.icon)}
                                <input
                                    type={
                                        field.type === 'password' && showPassword[field.id]
                                            ? 'text'
                                            : field.type
                                    }
                                    id={field.id}
                                    className="form-input"
                                    placeholder={field.placeholder}
                                    onChange={handleInputChange}
                                />
                                {field.type === 'password' && (
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => togglePasswordVisibility(field.id)}
                                    >
                                        {showPassword[field.id] ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                    <button type="submit" className="submit-button" disabled={loading}>
                        {loading ? 'Processing...' : (activeTab === 'login' ? 'Log In' : 'Create Account')}
                        {!loading && <ArrowLeft size={20} className="arrow-rotate" />}
                    </button>
                </form>

                <div className="divider">
                    <span>Or continue with</span>
                </div>

                <div className="social-buttons">
                    <button className="social-button" aria-label="Continue with Google">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z" fill="#4285F4" />
                            <path d="M12.2401 24.0008C15.4766 24.0008 18.2059 22.9382 20.1945 21.1039L16.3275 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.2401 24.0008Z" fill="#34A853" />
                            <path d="M5.50253 14.3003C5.00236 12.8099 5.00236 11.1961 5.50253 9.70575V6.61481H1.51649C-0.18551 10.0056 -0.18551 14.0004 1.51649 17.3912L5.50253 14.3003Z" fill="#FBBC05" />
                            <path d="M12.2401 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.034466 12.2401 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.61481L5.50264 9.70575C6.45064 6.86173 9.10947 4.74966 12.2401 4.74966Z" fill="#EA4335" />
                        </svg>
                    </button>
                    <button className="social-button" aria-label="Continue with Apple">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.05 20.28C15.8 22.09 14.41 22.06 12.95 22.06C11.38 22.06 10.91 21.14 9.17 21.14C7.38 21.14 6.82 22.03 5.38 22.06C3.92 22.09 2.44 20.69 1.25 18.97C-1.25 15.37 0.63 10.03 3.94 9.94C5.53 9.91 6.66 11.03 7.66 11.03C8.63 11.03 10.13 9.84 11.84 9.91C12.56 9.94 14.56 10.19 15.88 12.09C15.78 12.16 13.59 13.44 13.63 16.19C13.66 18.53 15.69 19.91 15.69 19.91C15.66 20.03 15.34 21.16 14.69 22.09L17.05 20.28ZM11.66 6.94C12.34 6.06 12.81 4.88 12.69 3.69C11.59 3.75 10.28 4.44 9.5 5.34C8.78 6.16 8.22 7.41 8.38 8.56C9.59 8.66 10.94 7.84 11.66 6.94Z" />
                        </svg>
                    </button>
                    <button className="social-button" aria-label="Continue with Facebook">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
                            <path d="M24 12.073C24 5.405 18.627 0 12 0C5.373 0 0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24V15.563H7.078V12.073H10.125V9.429C10.125 6.422 11.917 4.761 14.658 4.761C15.97 4.761 17.344 4.996 17.344 4.996V7.948H15.83C14.34 7.948 13.875 8.873 13.875 9.822V12.073H17.203L16.67 15.563H13.875V24C19.612 23.094 24 18.1 24 12.073Z" />
                        </svg>
                    </button>
                </div>

                <p className="terms-text">
                    By signing up, you agree to our <a href="#">Terms of Service</a> and{' '}
                    <a href="#">Privacy Policy</a>.
                </p>

                <div className="secure-badge">
                    <Lock size={12} className="text-green-600" />
                    Secure SSL Encrypted
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
