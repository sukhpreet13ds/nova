import { FiChevronRight } from 'react-icons/fi';
import newBG from '../assets/newBG.png';

const NewArrivals = () => {
    return (
        <section
            id="new-arrivals"
            className="new-arrivals-section"
            style={{ backgroundImage: `url(${newBG})` }}
        >
            <div className="new-arrivals-overlay" />
            <div className="new-arrivals-content-wrap container">
                <div className="new-arrivals-content">
                    <h2 className="new-arrivals-title">
                        <span>NEW</span>
                        <span className="title-pink">ARRIVALS</span>
                    </h2>
                    <p className="new-arrivals-subtitle">
                        Discover our latest
                        <br />
                        squishy collection.
                    </p>
                    <a href="#popular-collection" className="hero-cta pers-cta">
                        EXPLORE NOW <FiChevronRight className="cta-arrow" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default NewArrivals;
