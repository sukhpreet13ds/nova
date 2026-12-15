import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiSearch, FiUser, FiShoppingCart, FiChevronDown, FiX } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import novaLogo from '../assets/novaLogo.png';

const collectionItems = [
    { id: 1, title: 'GHOST SQUISHY' },
    { id: 2, title: 'PEACH SQUISHY' },
    { id: 3, title: 'CAT PAW SQUISHY' },
    { id: 4, title: 'DONUT SQUISHY' },
    { id: 5, title: 'CLOUD SQUISHY' },
    { id: 6, title: 'GAMER TOYS' },
    { id: 5, title: 'CHARACTER TOYS' },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
    const { openCart, totalCount } = useCart();

    const closeMenu = () => {
        setMenuOpen(false);
        setMobileCollectionsOpen(false);
    };

    return (
        <header className="navbar-wrapper">
            <nav className="navbar container">
                <Link to="/" className="navbar-logo">
                    <img src={novaLogo} alt="NOVA - Trending Toys. Premium Play." />
                </Link>

                <ul className="navbar-links">
                    <li>
                        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/shop" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                            Shop
                        </NavLink>
                    </li>
                    <li className="nav-dropdown-item">
                        <Link to="#collections" className="nav-link">
                            Categories <FiChevronDown className="nav-chevron" />
                        </Link>
                        <ul className="desktop-dropdown">
                            {collectionItems.map((item) => (
                                <li key={item.id}>
                                    <Link to={`#collection-${item.id}`} className="dropdown-link">
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                    <li>
                        <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                            About NOVA
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                            Contact
                        </NavLink>
                    </li>
                </ul>

                <div className="navbar-actions">
                    <button type="button" className="icon-btn" aria-label="Search">
                        <FiSearch />
                    </button>
                    <button type="button" className="icon-btn" aria-label="Account">
                        <FiUser />
                    </button>
                    <button
                        type="button"
                        className="icon-btn cart-btn"
                        aria-label="Shopping Cart"
                        onClick={openCart}
                    >
                        <FiShoppingCart />
                        <span className="cart-badge">{totalCount}</span>
                    </button>
                    <button
                        type="button"
                        className="icon-btn mobile-menu-btn"
                        aria-label="Toggle Menu"
                        onClick={() => setMenuOpen(true)}
                    >
                        <span className="burger-lines">
                            <span className="burger-line burger-line-top" />
                            <span className="burger-line burger-line-bottom" />
                        </span>
                    </button>
                </div>
            </nav>

            {menuOpen && (
                <div className="mobile-menu-overlay" onClick={closeMenu}>
                    <div className="mobile-menu-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="mobile-menu-header">
                            <Link to="/home" className="navbar-logo" onClick={closeMenu}>
                                <img src={novaLogo} alt="NOVA" />
                            </Link>
                            <button
                                type="button"
                                className="icon-btn mobile-close-btn"
                                aria-label="Close Menu"
                                onClick={closeMenu}
                            >
                                <FiX />
                            </button>
                        </div>

                        <ul className="mobile-menu-links">
                            <li>
                                <NavLink
                                    to="/"
                                    end
                                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                                    onClick={closeMenu}
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/shop"
                                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                                    onClick={closeMenu}
                                >
                                    Shop
                                </NavLink>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    className="mobile-nav-link mobile-dropdown-toggle"
                                    onClick={() => setMobileCollectionsOpen((prev) => !prev)}
                                >
                                    <span>Collections</span>
                                    <FiChevronDown
                                        className={`nav-chevron ${mobileCollectionsOpen ? 'rotated' : ''}`}
                                    />
                                </button>
                                {mobileCollectionsOpen && (
                                    <ul className="mobile-dropdown-list">
                                        {collectionItems.map((item) => (
                                            <li key={item.id}>
                                                <Link
                                                    to={`#collection-${item.id}`}
                                                    className="mobile-dropdown-link"
                                                    onClick={closeMenu}
                                                >
                                                    {item.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                            <li>
                                <NavLink
                                    to="/about"
                                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                                    onClick={closeMenu}
                                >
                                    About NOVA
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                                    onClick={closeMenu}
                                >
                                    Contact
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
