import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/api';
import type { Product } from '../data/products';

interface HomePageProps {
    onProductClick: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onProductClick }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await productService.getAll();
                setProducts(response.data);
            } catch (error) {
                console.error('Failed to fetch products', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="home-page">
            <div className="hero-banner">
                <div className="hero-content-inner">
                    <span className="hero-tag">New Arrival</span>
                    <h1>New Season Arrivals</h1>
                    <p>Get the latest kits from your favorite teams.</p>
                    <button className="hero-cta">Shop Now</button>
                </div>
            </div>

            <div className="product-grid">
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onClick={onProductClick}
                    />
                ))}
            </div>
        </div>
    );
};

export default HomePage;
