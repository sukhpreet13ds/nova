import { FiArrowRight } from 'react-icons/fi';
import novaLogo from '../assets/novaLogo.png';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            <img src={novaLogo} alt="NOVA" />
                        </a>
                        <p className="footer-desc">
                            Trending toys. Premium play.
                            <br />
                            Little things that make every
                            <br />
                            day feel a little brighter.
                        </p>
                        <a href="#about" className="footer-story-link">
                            Discover the NOVA story <FiArrowRight />
                        </a>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">SHOP</h4>
                        <ul className="footer-links">
                            <li><a href="#next-favourite">All toys</a></li>
                            <li><a href="#new-arrivals">New arrivals</a></li>
                            <li><a href="#collections">Squishies</a></li>
                            <li><a href="#collections">Gamer toys</a></li>
                            <li><a href="#happy">Gift ideas</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">CUSTOMER CARE</h4>
                        <ul className="footer-links">
                            <li><a href="#contact">Contact us</a></li>
                            <li><a href="#delivery">Delivery information</a></li>
                            <li><a href="#returns">Returns &amp; exchanges</a></li>
                            <li><a href="#track">Track your order</a></li>
                            <li><a href="#faq">FAQs</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-col-title">EXPLORE NOVA</h4>
                        <ul className="footer-links">
                            <li><a href="#about">Our story</a></li>
                            <li><a href="#collections">Our collections</a></li>
                            <li><a href="#faq">Care guide</a></li>
                            <li><a href="#contact">Get in touch</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copy">Copyright © 2026 NOVA. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#privacy">Privacy policy</a>
                        <a href="#terms">Terms of service</a>
                        <a href="#cookies">Cookie preferences</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
