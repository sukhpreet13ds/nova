import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FiChevronLeft,
    FiChevronRight,
    FiMinus,
    FiPlus,
    FiShoppingBag,
    FiZap,
    FiTruck,
    FiShield,
    FiRefreshCw,
} from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import col1 from '../assets/detailMain.webp';
import col2 from '../assets/col2.png';
import col3 from '../assets/col3.png';
import col4 from '../assets/burgerMain.webp';
import col5 from '../assets/col5.png';
import fav1 from '../assets/fav1.png';
import fav2 from '../assets/fav2.png';
import fav3 from '../assets/fav3.png';

const galleryImages = [col1, fav1, col2, col3, col4, col5, fav2, fav3];
const sizes = ['Mini', 'Original', 'Jumbo'];

const relatedProducts = [
    { id: 201, name: 'Gamer Controller Squishy', price: 299, image: col2 },
    { id: 202, name: 'Burger Food Squishy', price: 189, image: col3 },
    { id: 203, name: 'Unicorn Character Toy', price: 269, image: col4 },
    { id: 204, name: 'Jumbo Paw Squishy', price: 349, image: col5 },
    { id: 205, name: 'Little Ghost Squishy', price: 179, image: fav1 },
];

const ProductDetail = () => {
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const thumbsRef = useRef(null);

    const [activeImg, setActiveImg] = useState(galleryImages[0]);
    const [selectedSize, setSelectedSize] = useState('Original');
    const [quantity, setQuantity] = useState(1);

    // Lens zoom state (desktop mouse + mobile touch)
    const [zoomActive, setZoomActive] = useState(false);
    const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

    const updateZoomPosition = (clientX, clientY, target) => {
        const rect = target.getBoundingClientRect();
        const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
        setZoomPos({ x, y });
    };

    const handleMouseMove = (e) => {
        setZoomActive(true);
        updateZoomPosition(e.clientX, e.clientY, e.currentTarget);
    };

    const handleTouchStart = (e) => {
        if (e.touches.length > 0) {
            setZoomActive(true);
            updateZoomPosition(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
        }
    };

    const handleTouchMove = (e) => {
        if (e.touches.length > 0) {
            updateZoomPosition(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
        }
    };

    const scrollThumbs = (dir) => {
        if (thumbsRef.current) {
            thumbsRef.current.scrollBy({ left: dir * 160, behavior: 'smooth' });
        }
    };

    const handleAddToBag = () => {
        addToCart(
            {
                id: 1,
                name: 'Jumbo Astronaut Squishy',
                price: 249,
                image: activeImg,
                size: selectedSize,
            },
            quantity
        );
    };

    return (
        <section className="product-detail-page">
            <div className="container">
                <div className="pd-main-grid">
                    {/* Left: Main Image + Lens Zoom + Horizontal Mini Thumbnails */}
                    <div className="pd-gallery">
                        <div
                            className="pd-main-img-box"
                            onMouseEnter={() => setZoomActive(true)}
                            onMouseLeave={() => setZoomActive(false)}
                            onMouseMove={handleMouseMove}
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={() => setZoomActive(false)}
                        >
                            <img
                                src={activeImg}
                                alt="Jumbo Astronaut Squishy"
                                className={`pd-main-img ${zoomActive ? 'zoomed' : ''}`}
                                style={
                                    zoomActive
                                        ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`, transform: 'scale(2)' }
                                        : undefined
                                }
                            />
                        </div>

                        <div className="pd-thumbs-wrap">
                            <button
                                type="button"
                                className="pd-thumb-arrow"
                                aria-label="Previous thumbnails"
                                onClick={() => scrollThumbs(-1)}
                            >
                                <FiChevronLeft />
                            </button>
                            <div className="pd-thumbs-strip" ref={thumbsRef}>
                                {galleryImages.map((img, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        className={`pd-thumb-btn ${activeImg === img ? 'active' : ''}`}
                                        onClick={() => setActiveImg(img)}
                                    >
                                        <img src={img} alt={`Thumbnail ${idx + 1}`} />
                                    </button>
                                ))}
                            </div>
                            <button
                                type="button"
                                className="pd-thumb-arrow"
                                aria-label="Next thumbnails"
                                onClick={() => scrollThumbs(1)}
                            >
                                <FiChevronRight />
                            </button>
                        </div>
                    </div>

                    {/* Right: Product Info, Sizes, Price, Quantity, Buttons, Delivery */}
                    <div className="pd-info">
                        <p className="eyebrow-text">NOVA COLLECTION</p>
                        <h1 className="pd-title">Jumbo Astronaut Squishy</h1>

                        <div className="pd-price-row">
                            <span className="pd-price-current">R 249</span>
                            <span className="pd-price-old">R 329</span>
                        </div>

                        <div className="pd-size-block">
                            <span className="pd-label">Size: {selectedSize}</span>
                            <div className="pd-size-options">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        className={`pd-size-btn ${selectedSize === size ? 'active' : ''}`}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pd-qty-block">
                            <span className="pd-label">Quantity</span>
                            <div className="pd-qty-counter">
                                <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                >
                                    <FiMinus />
                                </button>
                                <span>{quantity}</span>
                                <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    onClick={() => setQuantity((q) => q + 1)}
                                >
                                    <FiPlus />
                                </button>
                            </div>
                        </div>

                        <div className="pd-action-buttons">
                            <button type="button" className="pd-btn-bag" onClick={handleAddToBag}>
                                <FiShoppingBag /> Add to Bag
                            </button>
                            <button
                                type="button"
                                className="pd-btn-buy"
                                onClick={() => {
                                    addToCart(
                                        {
                                            id: 1,
                                            name: 'Jumbo Astronaut Squishy',
                                            price: 249,
                                            image: activeImg,
                                            size: selectedSize,
                                        },
                                        quantity,
                                        false
                                    );
                                    navigate('/checkout');
                                }}
                            >
                                <FiZap /> Buy Now
                            </button>
                        </div>

                        <div className="pd-delivery-lines">
                            <div className="pd-delivery-line">
                                <FiTruck className="pd-delivery-icon" />
                                <span>Fast nationwide delivery across South Africa</span>
                            </div>
                            <div className="pd-delivery-line">
                                <FiShield className="pd-delivery-icon" />
                                <span>Safe, non-toxic &amp; ultra slow-rise material</span>
                            </div>
                            <div className="pd-delivery-line">
                                <FiRefreshCw className="pd-delivery-icon" />
                                <span>Easy 14-day returns &amp; gift-ready packaging</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Information Paragraph + Table */}
                <div className="pd-details-section">
                    <h2 className="pd-section-heading">PRODUCT INFORMATION</h2>
                    <p className="pd-description">
                        Meet the Jumbo Astronaut Squishy — your new favourite desk companion and stress-relief
                        sidekick. Crafted from premium slow-rise memory foam, it bounces back gently after every
                        squeeze and arrives in gift-ready NOVA packaging.
                    </p>

                    <table className="pd-spec-table">
                        <tbody>
                            <tr>
                                <th>Material</th>
                                <td>Premium slow-rise PU foam (non-toxic)</td>
                            </tr>
                            <tr>
                                <th>Dimensions</th>
                                <td>14 cm × 11 cm × 10 cm</td>
                            </tr>
                            <tr>
                                <th>Recommended Age</th>
                                <td>3+ years</td>
                            </tr>
                            <tr>
                                <th>Care Instructions</th>
                                <td>Wipe gently with a soft damp cloth</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* 5 Related / Suggested Products */}
                <div className="pd-related-section">
                    <h2 className="pd-section-heading">YOU MAY ALSO LIKE</h2>
                    <div className="pd-related-grid">
                        {relatedProducts.map((item) => (
                            <div
                                key={item.id}
                                className="shop-card clickable-card"
                                onClick={() => navigate('/product')}
                            >
                                <div className="shop-card-img">
                                    <img src={item.image} alt={item.name} />
                                </div>
                                <div className="shop-card-body">
                                    <h3 className="shop-card-title">{item.name}</h3>
                                    <p className="shop-card-price">R {item.price}</p>
                                    <div className="shop-card-actions" onClick={(e) => e.stopPropagation()}>
                                        <button
                                            type="button"
                                            className="shop-btn-bag"
                                            onClick={() => addToCart(item)}
                                        >
                                            <FiShoppingBag /> Add to Bag
                                        </button>
                                        <button
                                            type="button"
                                            className="shop-btn-buy"
                                            onClick={() => {
                                                addToCart(item, 1, false);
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

                    <div className="pd-explore-more-wrap">
                        <button
                            type="button"
                            className="pd-explore-more-btn"
                            onClick={() => navigate('/shop')}
                        >
                            Explore More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetail;
