import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiFilter, FiX, FiShoppingBag, FiZap } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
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

const allProducts = [
    { id: 1, name: 'Astronaut Squishy', price: 249, image: col1, collection: 'Squishies', popular: 'Astronaut', size: 'Original' },
    { id: 2, name: 'Gamer Controller Squishy', price: 299, image: col2, collection: 'Gamer Toys', popular: 'Controller', size: 'Original' },
    { id: 3, name: 'Burger Food Squishy', price: 189, image: col3, collection: 'Food Squishies', popular: 'Burger', size: 'Original' },
    { id: 4, name: 'Unicorn Character Toy', price: 269, image: col4, collection: 'Character Toys', popular: 'Unicorn', size: 'Jumbo' },
    { id: 5, name: 'Jumbo Paw Squishy', price: 349, image: col5, collection: 'Jumbo Squishies', popular: 'Paw', size: 'Jumbo' },
    { id: 6, name: 'Little Ghost Squishy', price: 179, image: fav1, collection: 'Squishies', popular: 'Ghost Squishy', size: 'Mini' },
    { id: 7, name: 'Happy Peach Squishy', price: 159, image: fav2, collection: 'Food Squishies', popular: 'Peach Squishy', size: 'Mini' },
    { id: 8, name: 'Shark Squishy', price: 229, image: fav3, collection: 'Character Toys', popular: 'Shark Squishy', size: 'Original' },
    { id: 9, name: 'Dice Squishy', price: 149, image: fav4, collection: 'Gamer Toys', popular: 'Dice Squishy', size: 'Mini' },
    { id: 10, name: 'Pencil Squishy', price: 139, image: fav5, collection: 'Squishies', popular: 'Pencil Squishy', size: 'Mini' },
    { id: 11, name: 'Cosmic Astronaut Jumbo', price: 429, image: col1, collection: 'Jumbo Squishies', popular: 'Astronaut', size: 'Jumbo' },
    { id: 12, name: 'Pro Pad Squishy', price: 319, image: col2, collection: 'Gamer Toys', popular: 'Controller', size: 'Original' },
    { id: 13, name: 'Cheeseburger Deluxe', price: 219, image: col3, collection: 'Food Squishies', popular: 'Burger', size: 'Original' },
    { id: 14, name: 'Dreamy Unicorn Mini', price: 169, image: col4, collection: 'Character Toys', popular: 'Unicorn', size: 'Mini' },
    { id: 15, name: 'Golden Paw Jumbo', price: 399, image: col5, collection: 'Jumbo Squishies', popular: 'Paw', size: 'Jumbo' },
    { id: 16, name: 'Glow Ghost Squishy', price: 199, image: fav1, collection: 'Squishies', popular: 'Ghost Squishy', size: 'Original' },
    { id: 17, name: 'Sweet Peach Jumbo', price: 329, image: fav2, collection: 'Food Squishies', popular: 'Peach Squishy', size: 'Jumbo' },
    { id: 18, name: 'Ocean Shark Buddy', price: 259, image: fav3, collection: 'Character Toys', popular: 'Shark Squishy', size: 'Original' },
    { id: 19, name: 'Lucky Dice Squishy', price: 169, image: fav4, collection: 'Gamer Toys', popular: 'Dice Squishy', size: 'Mini' },
    { id: 20, name: 'Desk Pencil Squishy', price: 149, image: fav5, collection: 'Squishies', popular: 'Pencil Squishy', size: 'Mini' },
    { id: 21, name: 'Space Explorer Squishy', price: 279, image: col1, collection: 'Squishies', popular: 'Astronaut', size: 'Original' },
    { id: 22, name: 'Retro Console Squishy', price: 289, image: col2, collection: 'Gamer Toys', popular: 'Controller', size: 'Original' },
    { id: 23, name: 'Snack Burger Squishy', price: 199, image: col3, collection: 'Food Squishies', popular: 'Burger', size: 'Mini' },
    { id: 24, name: 'Magic Unicorn Plush', price: 359, image: col4, collection: 'Character Toys', popular: 'Unicorn', size: 'Jumbo' },
    { id: 25, name: 'Mega Paw Squishy', price: 449, image: col5, collection: 'Jumbo Squishies', popular: 'Paw', size: 'Jumbo' },
];

const collectionOptions = ['Squishies', 'Gamer Toys', 'Food Squishies', 'Character Toys', 'Jumbo Squishies'];
const popularOptions = ['Ghost Squishy', 'Peach Squishy', 'Shark Squishy', 'Dice Squishy', 'Pencil Squishy'];
const sizeOptions = ['Mini', 'Original', 'Jumbo'];
const availabilityOptions = ['In Stock', 'New Arrivals', 'Gift Ready'];

const Shop = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [maxPrice, setMaxPrice] = useState(500);
    const [selectedCollections, setSelectedCollections] = useState([]);
    const [selectedPopular, setSelectedPopular] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedAvailability, setSelectedAvailability] = useState(['In Stock']);
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    const toggleOption = (value, list, setList) => {
        setList((prev) =>
            prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
        );
    };

    const clearFilters = () => {
        setMaxPrice(500);
        setSelectedCollections([]);
        setSelectedPopular([]);
        setSelectedSizes([]);
        setSelectedAvailability(['In Stock']);
    };

    const filteredProducts = allProducts.filter((product) => {
        if (product.price > maxPrice) return false;
        if (selectedCollections.length > 0 && !selectedCollections.includes(product.collection)) return false;
        if (selectedPopular.length > 0 && !selectedPopular.includes(product.popular)) return false;
        if (selectedSizes.length > 0 && !selectedSizes.includes(product.size)) return false;
        return true;
    });

    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const FilterContent = ({ isMobile = false }) => (
        <div className="filter-panel-inner">
            <div className="filter-header">
                <h2 className="filter-heading">FILTERS</h2>
                <div className="filter-header-actions">
                    <button type="button" className="clear-filters-btn" onClick={clearFilters}>
                        Clear all
                    </button>
                    {isMobile && (
                        <button
                            type="button"
                            className="icon-btn mobile-filter-close"
                            aria-label="Close Filters"
                            onClick={() => setMobileFilterOpen(false)}
                        >
                            <FiX />
                        </button>
                    )}
                </div>
            </div>

            <div className="filter-group">
                <div className="filter-group-head">
                    <h3 className="filter-title">Price Range</h3>
                    <span className="price-value">Up to R {maxPrice}</span>
                </div>
                <input
                    type="range"
                    min="100"
                    max="500"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="price-range-slider"
                />
                <div className="price-bounds">
                    <span>R 100</span>
                    <span>R 500</span>
                </div>
            </div>

            <div className="filter-group">
                <h3 className="filter-title">Collections</h3>
                <div className="filter-checkbox-list">
                    {collectionOptions.map((item) => (
                        <label key={item} className="filter-checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedCollections.includes(item)}
                                onChange={() => toggleOption(item, selectedCollections, setSelectedCollections)}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h3 className="filter-title">Popular</h3>
                <div className="filter-checkbox-list">
                    {popularOptions.map((item) => (
                        <label key={item} className="filter-checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedPopular.includes(item)}
                                onChange={() => toggleOption(item, selectedPopular, setSelectedPopular)}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h3 className="filter-title">Size</h3>
                <div className="filter-checkbox-list">
                    {sizeOptions.map((item) => (
                        <label key={item} className="filter-checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedSizes.includes(item)}
                                onChange={() => toggleOption(item, selectedSizes, setSelectedSizes)}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h3 className="filter-title">Availability</h3>
                <div className="filter-checkbox-list">
                    {availabilityOptions.map((item) => (
                        <label key={item} className="filter-checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedAvailability.includes(item)}
                                onChange={() => toggleOption(item, selectedAvailability, setSelectedAvailability)}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
            </div>

            {isMobile && (
                <div className="mobile-filter-footer">
                    <button
                        type="button"
                        className="apply-filters-btn"
                        onClick={() => setMobileFilterOpen(false)}
                    >
                        Apply Filters ({filteredProducts.length})
                    </button>
                </div>
            )}
        </div>
    );

    return (
        <section className="shop-page">
            <div className="container">
                <div className="shop-top-bar">
                    <div>
                        <p className="eyebrow-text">NOVA STORE</p>
                        <h1 className="shop-heading">ALL PRODUCTS</h1>
                    </div>

                    <div className="shop-top-actions">
                        <span className="shop-count">{filteredProducts.length} toys</span>
                        <button
                            type="button"
                            className="mobile-filter-trigger"
                            aria-label="Open Filters"
                            onClick={() => setMobileFilterOpen(true)}
                        >
                            <FiFilter />
                        </button>
                    </div>
                </div>

                <div className="shop-layout">
                    <aside className="shop-sidebar">
                        <FilterContent />
                    </aside>

                    <div className="shop-products-wrap">
                        <div className="shop-feature-banner">
                            <div className="shop-feature-text">
                                <span className="eyebrow-text">CURATED PICKS</span>
                                <h2 className="shop-feature-title">SQUEEZE MORE JOY INTO EVERY DAY</h2>
                                <p className="shop-feature-sub">
                                    Explore slow-rise squishies, gamer buddies &amp; gift-ready collectibles.
                                </p>
                            </div>
                            <div className="shop-feature-thumbs">
                                <img src={col1} alt="Astronaut Squishy" />
                                <img src={col4} alt="Unicorn Squishy" />
                                <img src={fav1} alt="Ghost Squishy" />
                            </div>
                        </div>

                        <div className="shop-products-grid">
                            {paginatedProducts.map((product) => (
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

                        <div className="shop-pagination">
                            <button
                                type="button"
                                className="page-btn"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(1)}
                            >
                                1
                            </button>
                            {totalPages > 1 && (
                                <button
                                    type="button"
                                    className={`page-btn ${currentPage === 2 ? 'active' : ''}`}
                                    onClick={() => setCurrentPage(2)}
                                >
                                    2
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {mobileFilterOpen && (
                <div className="mobile-filter-overlay" onClick={() => setMobileFilterOpen(false)}>
                    <div className="mobile-filter-drawer" onClick={(e) => e.stopPropagation()}>
                        <FilterContent isMobile />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Shop;
