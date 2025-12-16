import React from 'react';
import { ShoppingBag, User, Search, Menu, Home } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

interface LayoutProps {
    children: React.ReactNode;
    onNavigate: (page: string) => void;
    currentPage: string;
}

const Layout: React.FC<LayoutProps> = ({ children, onNavigate, currentPage }) => {
    const { cartCount } = useCart();
    const { user, isAuthenticated } = useAuth();

    return (
        <div className="app-container">
            <header className="main-header">
                <div className="header-left">
                    <button className="icon-button">
                        <Menu size={24} />
                    </button>
                    <Link to="/" className="logo-text" onClick={() => onNavigate('home')}>
                        The Jersey Store
                    </Link>
                </div>

                <div className="header-right">
                    <button className="icon-button">
                        <Search size={24} />
                    </button>
                    <Link to="/cart" className="icon-button cart-button" onClick={() => onNavigate('cart')}>
                        <ShoppingBag size={24} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>
                    <Link to="/login" className="icon-button" onClick={() => onNavigate('login')}>
                        <User size={24} />
                        {isAuthenticated && user && <span className="username-display" style={{ marginLeft: '8px', fontSize: '14px', fontWeight: 600 }}>{user.username}</span>}
                    </Link>
                </div>
            </header>

            <main className="main-content">
                {children}
            </main>

            <nav className="bottom-nav">
                <Link to="/" className={`nav-item ${currentPage === 'home' ? 'active' : ''}`} onClick={() => onNavigate('home')}>
                    <div className="nav-icon-wrapper">
                        <Home size={20} />
                    </div>
                    <span>Home</span>
                </Link>

                <Link to="/cart" className={`nav-item ${currentPage === 'cart' ? 'active' : ''}`} onClick={() => onNavigate('cart')}>
                    <div className="nav-icon-wrapper">
                        <ShoppingBag size={20} />
                        {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
                    </div>
                    <span>Cart</span>
                </Link>
                <Link to="/login" className="nav-item" onClick={() => onNavigate('login')}>
                    <div className="nav-icon-wrapper">
                        <User size={20} />
                    </div>
                    <span>Account</span>
                </Link>
            </nav>
        </div>
    );
};

export default Layout;
