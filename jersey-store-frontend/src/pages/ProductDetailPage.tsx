import React, { useState, useEffect } from 'react';
import { ArrowLeft, Share2, ShoppingCart, Minus, Plus, CheckCircle } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { productService } from '../services/api';

interface ProductDetailPageProps {
    product: Product;
    onBack: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product: initialProduct, onBack }) => {
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Product>(initialProduct);
    const [selectedSize, setSelectedSize] = useState('M');
    const [quantity, setQuantity] = useState(1);
    const [activeImage] = useState(0);

    // If we have an ID but incomplete data, fetch full details
    useEffect(() => {
        const fetchProduct = async () => {
            if (initialProduct.id) {
                try {
                    const response = await productService.getById(initialProduct.id);
                    setProduct(response.data);
                } catch (error) {
                    console.error('Failed to fetch product details', error);
                }
            }
        };
        fetchProduct();
    }, [initialProduct.id]);

    const handleAddToCart = () => {
        addToCart(product, selectedSize, quantity);
        alert('Added to cart!');
    };

    return (
        <div className="product-detail-page">
            <header className="detail-header">
                <button className="icon-button" onClick={onBack}>
                    <ArrowLeft size={24} />
                </button>
                <h1 className="header-title">Product Detail</h1>
                <div className="header-actions">
                    <button className="icon-button">
                        <Share2 size={24} />
                    </button>
                    <button className="icon-button">
                        <ShoppingCart size={24} />
                        <span className="cart-badge-dot">2</span>
                    </button>
                </div>
            </header>

            <div className="product-detail-content">
                <div className="product-gallery">
                    <div className="main-image-container">
                        <img src={product.image} alt={product.name} className="main-image" />
                        <span className="image-counter">1/3</span>
                    </div>
                    <div className="gallery-dots">
                        <span className={`dot ${activeImage === 0 ? 'active' : ''}`} />
                        <span className={`dot ${activeImage === 1 ? 'active' : ''}`} />
                        <span className={`dot ${activeImage === 2 ? 'active' : ''}`} />
                    </div>
                </div>

                <div className="product-info-section">
                    <div className="title-row">
                        <h1 className="detail-title">{product.name}</h1>
                        <button className="favorite-btn-circle">
                            <HeartIcon filled={false} />
                        </button>
                    </div>

                    <div className="price-row">
                        <span className="detail-price">Rs. {product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                            <>
                                <span className="detail-original-price">Rs. {product.originalPrice.toLocaleString()}</span>
                                <span className="discount-tag">16% OFF</span>
                            </>
                        )}
                    </div>

                    <div className="rating-row">
                        <span className="star-icon">★</span>
                        <span className="rating-text">{product.rating} ({product.reviews} Reviews)</span>
                        <span className="free-delivery">
                            <span className="truck-icon">🚚</span> Free Delivery
                        </span>
                    </div>

                    <div className="size-section">
                        <div className="section-header-row">
                            <h3>Select Size</h3>
                            <button className="size-chart-link">Size Chart</button>
                        </div>
                        <div className="size-options">
                            {['S', 'M', 'L', 'XL'].map((size) => (
                                <button
                                    key={size}
                                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="description-section">
                        <h3>Description</h3>
                        <p>{product.description}</p>
                        <button className="read-more">Read More</button>
                    </div>

                    <div className="authenticity-badge">
                        <CheckCircle size={20} className="check-icon" />
                        <div className="badge-text">
                            <strong>100% Authentic Product</strong>
                            <span>Cash on Delivery Available within Kathmandu Valley.</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="detail-footer">
                <div className="quantity-control">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={18} /></button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)}><Plus size={18} /></button>
                </div>
                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                    <ShoppingCart size={20} />
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

const HeartIcon = ({ filled }: { filled: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
);

export default ProductDetailPage;
