import { FiChevronRight } from 'react-icons/fi';

const SoftBanner = () => {
    return (
        <section className="soft-banner">
            <div className="soft-banner-inner container">
                <h2 className="new-arrivals-text">
                    SOFT <span className="dot-sep">•</span> SQUISHY <span className="dot-sep">•</span> COLLECTIBLE
                </h2>
                <a href="#next-favourite" className="new-arrivals-btn">
                    SHOP THE FULL RANGE <FiChevronRight />
                </a>
            </div>
        </section>
    );
};

export default SoftBanner;
