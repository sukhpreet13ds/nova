import { useState } from 'react';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import newBG from '../assets/conBG.webp';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        inquiry: 'General Inquiry',
        message: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormData({
            name: '',
            email: '',
            phone: '',
            inquiry: 'General Inquiry',
            message: '',
        });
    };

    return (
        <div className="contact-wrapper">
            <section
                className="page-hero-banner"
                style={{ backgroundImage: `url(${newBG})` }}
            >
                <div className="page-hero-overlay" />
                <div className="container page-hero-content">
                    <h1 className="page-hero-title">Contact Us</h1>
                </div>
            </section>

            <section className="contact-page">
                <div className="container">

                    <div className="contact-grid">
                        <div className="contact-info-card">
                            <h2 className="contact-company">NOVA TOYS</h2>
                            <p className="contact-lead">
                                Have a question about an order, wholesale, or our squishy collections?
                                Reach out and our team will get back to you.
                            </p>

                            <div className="contact-detail-list">
                                <div className="contact-detail-item">
                                    <FiMapPin className="contact-icon" />
                                    <div>
                                        <h4>Address</h4>
                                        <p>42 Kloof Street, Gardens, Cape Town, 8001, South Africa</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <FiMail className="contact-icon" />
                                    <div>
                                        <h4>Emails</h4>
                                        <p>hello@novatoys.co.za</p>
                                        <p>support@novatoys.co.za</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <FiPhone className="contact-icon" />
                                    <div>
                                        <h4>Phone Numbers</h4>
                                        <p>+27 21 555 0148</p>
                                        <p>+27 82 555 0192</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <form className="contact-form-card" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="contact-name">Full Name <span style={{ color: 'red' }}>*</span></label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    placeholder="Your full name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-row-2">
                                <div className="form-group">
                                    <label htmlFor="contact-email">Email Address <span style={{ color: 'red' }}>*</span></label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="contact-phone">Contact Number <span style={{ color: 'red' }}>*</span></label>
                                    <input
                                        id="contact-phone"
                                        type="tel"
                                        placeholder="+27 82 000 0000"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-inquiry">Inquiry Type <span style={{ color: 'red' }}>*</span></label>
                                <select
                                    id="contact-inquiry"
                                    value={formData.inquiry}
                                    onChange={(e) => setFormData({ ...formData, inquiry: e.target.value })}
                                >
                                    <option value="General Inquiry">General Inquiry</option>
                                    <option value="Order Support">Order Support</option>
                                    <option value="Wholesale & Bulk">Wholesale &amp; Bulk</option>
                                    <option value="Returns & Exchanges">Returns &amp; Exchanges</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-message">Message</label>
                                <textarea
                                    id="contact-message"
                                    rows="4"
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    required
                                />
                            </div>

                            <button type="submit" className="contact-submit-btn">
                                Send Message
                            </button>
                        </form>
                    </div>
                    <div className="contact-map-wrap">
                        <iframe
                            title="NOVA Toys Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d142863.4031775416!2d30.908551626979087!3d-29.868298996109466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ef7aa0001bc61b7%3A0xcca75546c4aa6e81!2sDurban%2C%20South%20Africa!5e1!3m2!1sen!2sin!4v1797317076065!5m2!1sen!2sin"
                            loading="lazy"
                            allowFullScreen
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
