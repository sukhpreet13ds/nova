import { useState } from 'react';
import { FiArrowRight, FiHeart } from 'react-icons/fi';
import col1 from '../assets/col1.png';
import fav2 from '../assets/fav2.png';
import col2 from '../assets/col2.png';
import fav1 from '../assets/fav1.png';

const filters = ['All favourites', 'Under $15', 'Jumbo joy'];

const products = [
    {
        id: 1,
        badge: 'FAN FAVOURITE',
        title: 'Jumbo Astronaut Squishy',
        subtitle: 'Space explorer · Jumbo',
        image: col1,
        category: 'Jumbo joy',
    },
    {
        id: 2,
        badge: 'SO SOFT',
        title: 'Happy Peach Squishy',
        subtitle: 'Slow-rise · Original',
        image: fav2,
        category: 'Under $15',
    },
    {
        id: 3,
        badge: 'TRENDING',
        title: 'Gamer Controller Squishy',
        subtitle: 'Desk buddy · Original',
        image: col2,
        category: 'Under $15',
    },
    {
        id: 4,
        badge: 'GIFT PICK',
        title: 'Little Ghost Squishy',
        subtitle: 'Pocket companion · Mini',
        image: fav1,
        category: 'Under $15',
    },
];

const MeetNextFavourite = () => {
    const [activeFilter, setActiveFilter] = useState('All favourites');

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
                    <a href="#collections" className="view-all-link">
                        View all toys <FiArrowRight className="view-all-arrow"/>
                    </a>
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
                        <div key={item.id} className="product-card">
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
                                <button type="button" className="add-to-bag-btn">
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
