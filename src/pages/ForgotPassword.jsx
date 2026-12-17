import { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
    };

    return (
        <section className="auth-page">
            <div className="container auth-container auth-container-wide">
                <div className="auth-card">
                    <p className="eyebrow-text">ACCOUNT RECOVERY</p>
                    <h1 className="auth-heading">FORGOT PASSWORD</h1>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-field">
                            <label htmlFor="forgot-email">Email Address</label>
                            <input
                                id="forgot-email"
                                type="email"
                                placeholder="Enter your registered email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {sent && (
                            <p className="auth-success-msg">
                                If an account exists for {email}, a reset link has been sent.
                            </p>
                        )}

                        <button type="submit" className="auth-submit-btn">
                            Send Reset Link
                        </button>
                    </form>

                    <p className="auth-switch">
                        Remembered your password?{' '}
                        <Link to="/login" className="auth-link">
                            Back to Login
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ForgotPassword;
