import { FiChevronRight } from 'react-icons/fi';
import heroR from '../assets/heroR.webp';
import col2 from '../assets/col2.png';
import col3 from '../assets/col3.png';
import col4 from '../assets/col4.png';
import col5 from '../assets/col5.png';
import ballSvg from '../assets/ball.svg';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-glow-bg" aria-hidden="true">
                <img src={col4} alt="" className="glow-img glow-1" />
                <img src={col2} alt="" className="glow-img glow-2" />
                <img src={col3} alt="" className="glow-img glow-3" />
                <img src={col4} alt="" className="glow-img glow-4" />
                <img src={col5} alt="" className="glow-img glow-5" />
                <img src={ballSvg} alt="" className="glow-img glow-6" />
                <img src={col3} alt="" className="glow-img glow-7" />
                <img src={ballSvg} alt="" className="glow-img glow-8" />
            </div>

            <div className="hero-container container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span className="title-white">TRENDING TOYS.</span>
                        <span className="title-gold">PREMIUM PLAY.</span>
                    </h1>
                    <p className="hero-subtitle">
                        A curated range of high-quality,
                        <br />
                        fun and trend-setting toys.
                    </p>
                    <Link to="/shop" className="hero-cta">
                        SHOP NOW <FiChevronRight className="cta-arrow" />
                    </Link>
                </div>

                <div className="hero-image-wrap">
                    <img src={heroR} alt="NOVA Astronaut Toy and Packaging" className="hero-image" />
                </div>
            </div>
        </section>
    );
};

export default Home;
