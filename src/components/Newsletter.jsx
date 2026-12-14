import { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';

const Newsletter = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setEmail('');
    };

    return (
        <section className="newsletter-section">
            <div className="container newsletter-container">
                <div className="newsletter-left">
                    <p className="eyebrow-text">YOUR NEXT HAPPY MAIL</p>
                    <h2 className="newsletter-heading">A little joy in your inbox.</h2>
                    <p className="newsletter-subtext">
                        New drops, playful finds and gift inspiration.
                        <br />
                        Be the first to meet your next favourite.
                    </p>
                </div>

                <div className="newsletter-right">
                    <form className="newsletter-form" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="newsletter-input"
                            aria-label="Email address"
                        />
                        <button type="submit" className="newsletter-btn">
                            Join the club <FiArrowRight />
                        </button>
                    </form>
                    <p className="newsletter-note">
                        By subscribing, you agree to our Privacy Policy.
                        <br />
                        Unsubscribe whenever you like.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
