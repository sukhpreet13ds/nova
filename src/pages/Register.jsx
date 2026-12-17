import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        country: '',
        fullAddress: '',
        password: '',
        confirmPassword: '',
    });

    const handleChange = (field) => (e) => {
        setForm({ ...form, [field]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/profile');
    };

    return (
        <section className="auth-page">
            <div className="container auth-container auth-container-wide">
                <div className="auth-card">
                    <p className="eyebrow-text">JOIN NOVA</p>
                    <h1 className="auth-heading">CREATE ACCOUNT</h1>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-row-2">
                            <div className="auth-field">
                                <label>First Name</label>
                                <input type="text" placeholder="First Name" value={form.firstName} onChange={handleChange('firstName')} required />
                            </div>
                            <div className="auth-field">
                                <label>Last Name</label>
                                <input type="text" placeholder="Last Name" value={form.lastName} onChange={handleChange('lastName')} required />
                            </div>
                        </div>

                        <div className="auth-row-2">
                            <div className="auth-field">
                                <label>Email</label>
                                <input type="email" placeholder="you@example.com" value={form.email} onChange={handleChange('email')} required />
                            </div>
                            <div className="auth-field">
                                <label>Phone Number</label>
                                <input type="tel" placeholder="+27 82 000 0000" value={form.phone} onChange={handleChange('phone')} required />
                            </div>
                        </div>

                        <div className="auth-row-2">
                            <div className="auth-field">
                                <label>Street</label>
                                <input type="text" placeholder="Street address" value={form.street} onChange={handleChange('street')} required />
                            </div>
                            <div className="auth-field">
                                <label>City</label>
                                <input type="text" placeholder="City" value={form.city} onChange={handleChange('city')} required />
                            </div>
                        </div>

                        <div className="auth-row-2">
                            <div className="auth-field">
                                <label>State / Province</label>
                                <input type="text" placeholder="State / Province" value={form.state} onChange={handleChange('state')} required />
                            </div>
                            <div className="auth-field">
                                <label>Country</label>
                                <input type="text" placeholder="Country" value={form.country} onChange={handleChange('country')} required />
                            </div>
                        </div>

                        <div className="auth-field">
                            <label>Full Address</label>
                            <textarea rows="2" placeholder="Full delivery address" value={form.fullAddress} onChange={handleChange('fullAddress')} required />
                        </div>

                        <div className="auth-row-2">
                            <div className="auth-field">
                                <label>Password</label>
                                <input type="password" placeholder="Create password" value={form.password} onChange={handleChange('password')} required />
                            </div>
                            <div className="auth-field">
                                <label>Confirm Password</label>
                                <input type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange('confirmPassword')} required />
                            </div>
                        </div>

                        <button type="submit" className="auth-submit-btn">
                            Register
                        </button>
                    </form>

                    <p className="auth-switch">
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Register;
