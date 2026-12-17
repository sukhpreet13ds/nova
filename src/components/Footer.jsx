import { FiArrowRight } from 'react-icons/fi';
import novaLogo from '../assets/novaLogo.png';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <img src={novaLogo} alt="NOVA" />
                        </Link>
                        <p className="footer-desc">
                            Trending toys. Premium play.
                            <br />
                            Little things that make every
                            <br />
                            day feel a little brighter.
                        </p>
                        <Link to="/about" className="footer-story-link">
                            Discover the NOVA story <FiArrowRight />
                        </Link>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">SHOP</h4>
                        <ul className="footer-links">
                            <li><Link to="/shop">All toys</Link></li>
                            <li><Link to="/category">Squishies</Link></li>
                            <li><Link to="/category">Gamer toys</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">CUSTOMER CARE</h4>
                        <ul className="footer-links">
                            <li><Link to="/contact">Contact us</Link></li>
                            <li><Link to="/delivery-info">Delivery information</Link></li>
                            <li><Link to="/returns">Returns &amp; exchanges</Link></li>
                            <li><Link to="/profile">Track your order</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">EXPLORE NOVA</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">Our story</Link></li>
                            <li><Link to="/category">Our collections</Link></li>
                            <li><Link to="/contact">Get in touch</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copy">Copyright © 2026 NOVA. All rights reserved.</p>
                    <div className="footer-legal">
                        <Link to="/privacy-policy">Privacy policy</Link>
                        <Link to="/terms">Terms of service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
