import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/profile');
    };

    return (
        <section className="auth-page">
            <div className="container auth-container auth-container-wide">
                <div className="auth-card">
                    <p className="eyebrow-text">WELCOME BACK</p>
                    <h1 className="auth-heading">LOGIN</h1>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-field">
                            <label htmlFor="login-email">Email Address</label>
                            <input
                                id="login-email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="login-password">Password</label>
                            <input
                                id="login-password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-links-row">
                            <Link to="/forgot-password" className="auth-link">
                                Forgot Password?
                            </Link>
                        </div>

                        <button type="submit" className="auth-submit-btn">
                            Login
                        </button>
                    </form>

                    <p className="auth-switch">
                        Don&apos;t have an account?{' '}
                        <Link to="/register" className="auth-link">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Login;
