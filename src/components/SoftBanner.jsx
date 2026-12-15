import { FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SoftBanner = () => {
    return (
        <section className="soft-banner">
            <div className="soft-banner-inner container">
                <h2 className="new-arrivals-text">
                    SOFT <span className="dot-sep">•</span> SQUISHY <span className="dot-sep">•</span> COLLECTIBLE
                </h2>
                <Link to="/shop" className="new-arrivals-btn">
                    SHOP THE FULL RANGE <FiChevronRight />
                </Link>
            </div>
        </section>
    );
};

export default SoftBanner;
