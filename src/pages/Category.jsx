import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiZap, FiChevronRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import newBG from '../assets/newBG.png';
import col1 from '../assets/col1.png';
import col2 from '../assets/col2.png';
import col3 from '../assets/col3.png';
import col4 from '../assets/col4.png';
import col5 from '../assets/col5.png';
import fav1 from '../assets/fav1.png';
import fav2 from '../assets/fav2.png';
import fav3 from '../assets/fav3.png';
import fav4 from '../assets/fav4.png';
import fav5 from '../assets/fav5.png';

const categoryProducts = [
    { id: 1, name: 'Astronaut Squishy', price: 249, image: col1 },
    { id: 2, name: 'Little Ghost Squishy', price: 179, image: fav1 },
    { id: 3, name: 'Happy Peach Squishy', price: 159, image: fav2 },
    { id: 4, name: 'Jumbo Paw Squishy', price: 349, image: col5 },
    { id: 5, name: 'Cloud Squishy', price: 189, image: fav5 },
    { id: 6, name: 'Burger Food Squishy', price: 199, image: col3 },
    { id: 7, name: 'Gamer Controller Squishy', price: 299, image: col2 },
    { id: 8, name: 'Unicorn Character Toy', price: 269, image: col4 },
    { id: 9, name: 'Shark Squishy', price: 229, image: fav3 },
    { id: 10, name: 'Dice Squishy', price: 149, image: fav4 },
];

const Category = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [sortBy, setSortBy] = useState('featured');

    const sortedProducts = [...categoryProducts].sort((a, b) => {
        if (sortBy === 'low') return a.price - b.price;
        if (sortBy === 'high') return b.price - a.price;
        return 0;
    });

    return (
        <section className="category-page">
            <div
                className="category-hero"
                style={{ backgroundImage: `url(${newBG})` }}
            >
                <div className="category-hero-overlay" />
                <div className="container category-hero-inner">
                    <div className="category-breadcrumb">
                        <Link to="/">Home</Link>
                        <FiChevronRight />
                        <span>Collections</span>
                        <FiChevronRight />
                        <span className="crumb-active">Squishies</span>
                    </div>
                    <h1 className="category-hero-title">SQUISHIES COLLECTION</h1>
                    <p className="category-hero-desc">
                        Ultra-soft, slow-rise companions crafted for desk play, stress relief, and everyday gifting.
                    </p>
                    <div className="category-badges">
                        <span className="category-badge">{categoryProducts.length} Curated Toys</span>
                        <span className="category-badge">Slow-Rise Memory Foam</span>
                        <span className="category-badge">Gift-Ready Packaging</span>
                    </div>
                </div>
            </div>

            <div className="container category-content">
                <div className="category-toolbar">
                    <p className="category-count">
                        Showing <strong>{sortedProducts.length}</strong> products in Squishies
                    </p>
                    <div className="category-sort">
                        <label htmlFor="category-sort-select">Sort by:</label>
                        <select
                            id="category-sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="featured">Featured</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <div className="category-products-grid">
                    {sortedProducts.map((product) => (
                        <div
                            key={product.id}
                            className="shop-card clickable-card"
                            onClick={() => navigate('/product')}
                        >
                            <div className="shop-card-img">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="shop-card-body">
                                <h3 className="shop-card-title">{product.name}</h3>
                                <p className="shop-card-price">R {product.price}</p>
                                <div className="shop-card-actions" onClick={(e) => e.stopPropagation()}>
                                    <button
                                        type="button"
                                        className="shop-btn-bag"
                                        onClick={() => addToCart(product)}
                                    >
                                        <FiShoppingBag /> Add to Bag
                                    </button>
                                    <button
                                        type="button"
                                        className="shop-btn-buy"
                                        onClick={() => {
                                            addToCart(product, 1, false);
                                            navigate('/checkout');
                                        }}
                                    >
                                        <FiZap /> Buy Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Category;
