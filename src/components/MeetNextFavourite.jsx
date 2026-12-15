import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiHeart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import col1 from '../assets/col1.png';
import fav2 from '../assets/fav2.png';
import col2 from '../assets/col2.png';
import fav1 from '../assets/fav1.png';
import { Link } from 'react-router-dom';

const filters = ['All favourites', 'Under $15', 'Jumbo joy'];

const products = [
    {
        id: 1,
        badge: 'FAN FAVOURITE',
        title: 'Jumbo Astronaut Squishy',
        subtitle: 'Space explorer · Jumbo',
        price: 249,
        image: col1,
        category: 'Jumbo joy',
    },
    {
        id: 2,
        badge: 'SO SOFT',
        title: 'Happy Peach Squishy',
        subtitle: 'Slow-rise · Original',
        price: 159,
        image: fav2,
        category: 'Under $15',
    },
    {
        id: 3,
        badge: 'TRENDING',
        title: 'Gamer Controller Squishy',
        subtitle: 'Desk buddy · Original',
        price: 299,
        image: col2,
        category: 'Under $15',
    },
    {
        id: 4,
        badge: 'GIFT PICK',
        title: 'Little Ghost Squishy',
        subtitle: 'Pocket companion · Mini',
        price: 179,
        image: fav1,
        category: 'Under $15',
    },
];

const MeetNextFavourite = () => {
    const [activeFilter, setActiveFilter] = useState('All favourites');
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const visibleProducts =
        activeFilter === 'All favourites'
            ? products
            : products.filter((p) => p.category === activeFilter);

    return (
        <section id="next-favourite" className="favourite-section">
            <div className="container">
                <p className="eyebrow-text">THE EVERYDAY JOY EDIT</p>
                <div className="favourite-header">
                    <h2 className="favourite-heading">MEET YOUR NEXT FAVOURITE</h2>
                    <Link to="/shop" className="view-all-link">
                        View all toys <FiArrowRight className="view-all-arrow"/>
                    </Link>
                </div>

                <div className="filter-pills">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="favourite-grid">
                    {visibleProducts.map((item) => (
                        <div
                            key={item.id}
                            className="product-card clickable-card"
                            onClick={() => navigate('/product')}
                        >
                            <div className="product-img-wrap">
                                <span className="product-badge">{item.badge}</span>
                                <button
                                    type="button"
                                    className="wishlist-btn"
                                    aria-label={`Save ${item.title}`}
                                >
                                    <FiHeart />
                                </button>
                                <img src={item.image} alt={item.title} />
                            </div>
                            <div className="product-info">
                                <h3 className="product-title">{item.title}</h3>
                                <p className="product-subtitle">{item.subtitle}</p>
                                <p className="product-price">R {item.price}</p>
                                <button
                                    type="button"
                                    className="add-to-bag-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        addToCart({
                                            id: item.id,
                                            name: item.title,
                                            price: item.price,
                                            image: item.image,
                                            size: item.subtitle,
                                        });
                                    }}
                                >
                                    + Add to bag
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MeetNextFavourite;
