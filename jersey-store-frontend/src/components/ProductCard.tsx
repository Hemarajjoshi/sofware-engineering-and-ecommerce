import React from 'react';
import { Plus, Heart, Star } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
    return (
        <div className="product-card" onClick={() => onClick(product)}>
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <button className="favorite-button">
                    <Heart size={18} />
                </button>
                {product.isNew && <span className="badge new">NEW ARRIVAL</span>}
                {product.isHot && <span className="badge hot">HOT</span>}
                {product.isSale && <span className="badge sale">SALE</span>}
            </div>

            <div className="product-info">
                <div className="product-rating">
                    <Star size={12} fill="#FBBF24" color="#FBBF24" />
                    <span>{product.rating} ({product.reviews})</span>
                </div>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-category">{product.category}</p>

                <div className="product-footer">
                    <div className="product-price">
                        <span className="current-price">Rs. {product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                            <span className="original-price">Rs. {product.originalPrice.toLocaleString()}</span>
                        )}
                    </div>
                    <button className="add-button">
                        <Plus size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
