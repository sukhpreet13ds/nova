import { useState } from 'react';
import { FiLock, FiTag, FiCreditCard } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import col1 from '../assets/col1.png';

const Checkout = () => {
    const { cartItems, subtotal } = useCart();

    const [delivery, setDelivery] = useState({
        fullName: 'Sarah Jenkins',
        email: 'sarah.jenkins@example.com',
        phone: '+27 82 555 0192',
        country: 'South Africa',
        city: 'Cape Town',
        address: '42 Kloof Street, Gardens, Apartment 4B',
    });


    const displayItems =
        cartItems.length > 0
            ? cartItems
            : [{ id: 1, name: 'Jumbo Astronaut Squishy', size: 'Original', price: 249, quantity: 1, image: col1 }];

    const displaySubtotal = cartItems.length > 0 ? subtotal : 249;

    return (
        <section className="checkout-page">
            <div className="container">
                <p className="checkout-eyebrow">GUEST CHECKOUT</p>
                <h1 className="checkout-heading">Delivery &amp; Payment</h1>

                <div className="checkout-grid">
                    {/* Left: Editable Delivery Information */}
                    <div className="checkout-card">
                        <h2 className="checkout-card-title">Delivery Information</h2>

                        <div className="checkout-form">
                            <div className="checkout-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    value={delivery.fullName}
                                    onChange={(e) => setDelivery({ ...delivery, fullName: e.target.value })}
                                />
                            </div>

                            <div className="checkout-row-2">
                                <div className="checkout-field">
                                    <label>Email ID</label>
                                    <input
                                        type="email"
                                        value={delivery.email}
                                        onChange={(e) => setDelivery({ ...delivery, email: e.target.value })}
                                    />
                                </div>
                                <div className="checkout-field">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        value={delivery.phone}
                                        onChange={(e) => setDelivery({ ...delivery, phone: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="checkout-row-2">
                                <div className="checkout-field">
                                    <label>Country</label>
                                    <select
                                        value={delivery.country}
                                        onChange={(e) => setDelivery({ ...delivery, country: e.target.value })}
                                    >
                                        <option value="South Africa">South Africa</option>
                                        <option value="Namibia">Namibia</option>
                                        <option value="Botswana">Botswana</option>
                                    </select>
                                </div>
                                <div className="checkout-field">
                                    <label>Province / City</label>
                                    <select
                                        value={delivery.city}
                                        onChange={(e) => setDelivery({ ...delivery, city: e.target.value })}
                                    >
                                        <option value="Cape Town">Cape Town</option>
                                        <option value="Johannesburg">Johannesburg</option>
                                        <option value="Durban">Durban</option>
                                        <option value="Pretoria">Pretoria</option>
                                    </select>
                                </div>
                            </div>

                            <div className="checkout-field">
                                <label>Full Delivery Address</label>
                                <textarea
                                    rows="3"
                                    value={delivery.address}
                                    onChange={(e) => setDelivery({ ...delivery, address: e.target.value })}
                                />
                            </div>

                            <div className="checkout-field">
                                <label>Payment Method</label>
                                <div className="payment-method-box">
                                    <FiCreditCard />
                                    <span>Online Payment (Secure Card Checkout)</span>
                                </div>
                            </div>

                            <button type="button" className="checkout-pay-btn">
                                <FiLock /> Pay R {displaySubtotal}.00
                            </button>
                        </div>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="checkout-card checkout-summary-card">
                        <h2 className="checkout-card-title">Order Summary</h2>

                        <div className="checkout-items-list">
                            {displayItems.map((item) => (
                                <div key={item.id} className="checkout-item-row">
                                    <img src={item.image} alt={item.name} className="checkout-item-img" />
                                    <div className="checkout-item-info">
                                        <h4>{item.name}</h4>
                                        <span>
                                            {item.size || 'Original'} × {item.quantity}
                                        </span>
                                    </div>
                                    <span className="checkout-item-price">R {item.price * item.quantity}.00</span>
                                </div>
                            ))}
                        </div>


                        <div className="checkout-totals">
                            <div className="checkout-total-row">
                                <span>Subtotal</span>
                                <span>R {displaySubtotal}.00</span>
                            </div>
                            <div className="checkout-total-row checkout-total-final">
                                <span>Total</span>
                                <span>R {displaySubtotal}.00</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Checkout;
