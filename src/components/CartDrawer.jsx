import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiX, FiChevronLeft, FiChevronRight, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import col1 from '../assets/col1.png';
import col2 from '../assets/col2.png';
import col3 from '../assets/col3.png';
import fav1 from '../assets/fav1.png';
import fav2 from '../assets/fav2.png';

const suggestedProducts = [
    { id: 101, name: 'Astronaut Squishy', price: 249, image: col1, size: 'Original' },
    { id: 102, name: 'Gamer Controller', price: 299, image: col2, size: 'Original' },
    { id: 103, name: 'Burger Squishy', price: 189, image: col3, size: 'Original' },
    { id: 104, name: 'Little Ghost', price: 179, image: fav1, size: 'Mini' },
    { id: 105, name: 'Happy Peach', price: 159, image: fav2, size: 'Mini' },
];

const CartDrawer = () => {
    const { cartItems, isCartOpen, closeCart, addToCart, updateQuantity, totalCount, subtotal } = useCart();
    const navigate = useNavigate();
    const sliderRef = useRef(null);

    if (!isCartOpen) return null;

    const scrollSuggestions = (dir) => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: dir * 180, behavior: 'smooth' });
        }
    };

    return (
        <div className="cart-overlay" onClick={closeCart}>
            <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2 className="cart-title">YOUR CART ({totalCount})</h2>
                    <button type="button" className="cart-close-btn" aria-label="Close Cart" onClick={closeCart}>
                        <FiX />
                    </button>
                </div>

                <div className="cart-body">
                    {cartItems.length === 0 ? (
                        <p className="cart-empty">Your cart is empty. Add some squishy joy below!</p>
                    ) : (
                        <div className="cart-items-list">
                            {cartItems.map((item) => (
                                <div key={item.id} className="cart-item-row">
                                    <img src={item.image} alt={item.name} className="cart-item-img" />
                                    <div className="cart-item-info">
                                        <h4 className="cart-item-name">{item.name}</h4>
                                        {item.size && <span className="cart-item-size">{item.size}</span>}
                                        <p className="cart-item-price">R {item.price}</p>
                                    </div>
                                    <div className="cart-qty-control">
                                        <button
                                            type="button"
                                            aria-label="Decrease quantity"
                                            onClick={() => updateQuantity(item.id, -1)}
                                        >
                                            <FiMinus />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            type="button"
                                            aria-label="Increase quantity"
                                            onClick={() => updateQuantity(item.id, 1)}
                                        >
                                            <FiPlus />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="cart-more-section">
                        <div className="cart-more-header">
                            <h3 className="cart-more-title">MORE PRODUCTS</h3>
                            <div className="cart-more-arrows">
                                <button type="button" aria-label="Scroll left" onClick={() => scrollSuggestions(-1)}>
                                    <FiChevronLeft />
                                </button>
                                <button type="button" aria-label="Scroll right" onClick={() => scrollSuggestions(1)}>
                                    <FiChevronRight />
                                </button>
                            </div>
                        </div>

                        <div className="cart-more-slider" ref={sliderRef}>
                            {suggestedProducts.map((prod) => (
                                <div key={prod.id} className="cart-more-card">
                                    <img src={prod.image} alt={prod.name} className="cart-more-img" />
                                    <h4 className="cart-more-name">{prod.name}</h4>
                                    <p className="cart-more-price">R {prod.price}</p>
                                    <button
                                        type="button"
                                        className="cart-more-add"
                                        onClick={() => addToCart(prod)}
                                    >
                                        + Add
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="cart-footer">
                    <div className="cart-subtotal-row">
                        <span>Subtotal</span>
                        <span className="cart-subtotal-val">R {subtotal}</span>
                    </div>
                    <button
                        type="button"
                        className="cart-checkout-btn"
                        onClick={() => {
                            closeCart();
                            navigate('/checkout');
                        }}
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </aside>
        </div>
    );
};

export default CartDrawer;
