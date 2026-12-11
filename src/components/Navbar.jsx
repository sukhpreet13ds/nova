import { useState } from 'react';
import { FiSearch, FiUser, FiShoppingCart, FiChevronDown, FiX } from 'react-icons/fi';
import novaLogo from '../assets/novaLogo.png';

const collectionItems = [
    { id: 1, title: 'SQUISHIES' },
    { id: 2, title: 'GAMER TOYS' },
    { id: 3, title: 'FOOD SQUISHIES' },
    { id: 4, title: 'CHARACTER TOYS' },
    { id: 5, title: 'JUMBO SQUISHIES' },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
        setMobileCollectionsOpen(false);
    };

    return (
        <header className="navbar-wrapper">
            <nav className="navbar container">
                <a href="#home" className="navbar-logo">
                    <img src={novaLogo} alt="NOVA - Trending Toys. Premium Play." />
                </a>

                <ul className="navbar-links">
                    <li>
                        <a href="#home" className="nav-link active">Home</a>
                    </li>
                    <li>
                        <a href="#shop" className="nav-link">
                            Shop
                        </a>
                    </li>
                    <li className="nav-dropdown-item">
                        <a href="#collections" className="nav-link">
                            Collections <FiChevronDown className="nav-chevron" />
                        </a>
                        <ul className="desktop-dropdown">
                            {collectionItems.map((item) => (
                                <li key={item.id}>
                                    <a href={`#collection-${item.id}`} className="dropdown-link">
                                        {item.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </li>
                    <li>
                        <a href="#about" className="nav-link">About NOVA</a>
                    </li>
                    <li>
                        <a href="#contact" className="nav-link">Contact</a>
                    </li>
                </ul>

                <div className="navbar-actions">
                    <button type="button" className="icon-btn" aria-label="Search">
                        <FiSearch />
                    </button>
                    <button type="button" className="icon-btn" aria-label="Account">
                        <FiUser />
                    </button>
                    <button type="button" className="icon-btn cart-btn" aria-label="Shopping Cart">
                        <FiShoppingCart />
                        <span className="cart-badge">0</span>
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
                            <a href="#home" className="navbar-logo" onClick={closeMenu}>
                                <img src={novaLogo} alt="NOVA" />
                            </a>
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
                                <a href="#home" className="mobile-nav-link active" onClick={closeMenu}>
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#shop" className="mobile-nav-link" onClick={closeMenu}>
                                    Shop
                                </a>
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
                                                <a
                                                    href={`#collection-${item.id}`}
                                                    className="mobile-dropdown-link"
                                                    onClick={closeMenu}
                                                >
                                                    {item.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                            <li>
                                <a href="#about" className="mobile-nav-link" onClick={closeMenu}>
                                    About NOVA
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
