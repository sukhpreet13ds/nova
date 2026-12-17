import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiPackage, FiShoppingBag, FiGrid, FiLogOut } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const sampleOrders = [
    { id: '#NV-1042', date: '12 Dec 2026', items: 'Jumbo Astronaut Squishy × 1', total: 'R 249.00', status: 'Delivered' },
    { id: '#NV-1038', date: '04 Dec 2026', items: 'Gamer Controller Squishy × 2', total: 'R 598.00', status: 'Shipped' },
    { id: '#NV-1021', date: '22 Nov 2026', items: 'Little Ghost Squishy × 1', total: 'R 179.00', status: 'Delivered' },
];

const Profile = () => {
    const navigate = useNavigate();
    const { openCart, totalCount } = useCart();
    const [activeTab, setActiveTab] = useState('profile');
    const [saved, setSaved] = useState(false);

    const [profile, setProfile] = useState({
        firstName: 'Sarah',
        lastName: 'Jenkins',
        email: 'sarah.jenkins@example.com',
        phone: '+27 82 555 0192',
        street: '42 Kloof Street',
        city: 'Cape Town',
        state: 'Western Cape',
        country: 'South Africa',
        fullAddress: '42 Kloof Street, Gardens, Cape Town, 8001, South Africa',
    });

    const handleChange = (field) => (e) => {
        setSaved(false);
        setProfile({ ...profile, [field]: e.target.value });
    };

    const handleSave = (e) => {
        e.preventDefault();
        setSaved(true);
    };

    return (
        <section className="profile-page">
            <div className="container">
                <p className="profile-eyebrow">MY ACCOUNT</p>
                <h1 className="profile-welcome">
                    Welcome, {profile.firstName} {profile.lastName}
                </h1>

                <div className="profile-layout">
                    {/* Left Sidebar Tabs */}
                    <aside className="profile-sidebar">
                        <button
                            type="button"
                            className={`profile-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                            onClick={() => setActiveTab('profile')}
                        >
                            <FiUser /> Profile Details
                        </button>
                        <button
                            type="button"
                            className={`profile-tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                            onClick={() => setActiveTab('orders')}
                        >
                            <FiPackage /> Your Orders
                        </button>
                        <button
                            type="button"
                            className="profile-tab-btn"
                            onClick={openCart}
                        >
                            <FiShoppingBag /> My Cart ({totalCount})
                        </button>
                        <button
                            type="button"
                            className="profile-tab-btn"
                            onClick={() => navigate('/shop')}
                        >
                            <FiGrid /> All Products
                        </button>
                        <button
                            type="button"
                            className="profile-tab-btn profile-logout-btn"
                            onClick={() => navigate('/login')}
                        >
                            <FiLogOut /> Logout
                        </button>
                    </aside>

                    {/* Right Panel */}
                    <div className="profile-content-card">
                        {activeTab === 'profile' ? (
                            <div>
                                <h2 className="profile-card-heading">Personal Information</h2>
                                <form className="profile-form" onSubmit={handleSave}>
                                    <div className="profile-row-2">
                                        <div className="profile-field">
                                            <label>First Name</label>
                                            <input type="text" value={profile.firstName} onChange={handleChange('firstName')} />
                                        </div>
                                        <div className="profile-field">
                                            <label>Last Name</label>
                                            <input type="text" value={profile.lastName} onChange={handleChange('lastName')} />
                                        </div>
                                    </div>

                                    <div className="profile-row-2">
                                        <div className="profile-field">
                                            <label>Email (Cannot be changed)</label>
                                            <input type="email" value={profile.email} disabled className="input-disabled" />
                                        </div>
                                        <div className="profile-field">
                                            <label>Phone Number</label>
                                            <input type="tel" value={profile.phone} onChange={handleChange('phone')} />
                                        </div>
                                    </div>

                                    <div className="profile-row-2">
                                        <div className="profile-field">
                                            <label>Street</label>
                                            <input type="text" value={profile.street} onChange={handleChange('street')} />
                                        </div>
                                        <div className="profile-field">
                                            <label>City</label>
                                            <input type="text" value={profile.city} onChange={handleChange('city')} />
                                        </div>
                                    </div>

                                    <div className="profile-row-2">
                                        <div className="profile-field">
                                            <label>State / Province</label>
                                            <input type="text" value={profile.state} onChange={handleChange('state')} />
                                        </div>
                                        <div className="profile-field">
                                            <label>Country</label>
                                            <input type="text" value={profile.country} onChange={handleChange('country')} />
                                        </div>
                                    </div>

                                    <div className="profile-field">
                                        <label>Full Address</label>
                                        <textarea rows="3" value={profile.fullAddress} onChange={handleChange('fullAddress')} />
                                    </div>

                                    {saved && <p className="profile-saved-msg">Changes saved successfully.</p>}

                                    <button type="submit" className="profile-save-btn">
                                        Save Changes
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div>
                                <h2 className="profile-card-heading">Your Orders</h2>
                                <div className="orders-table-wrap">
                                    <table className="orders-table">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Date</th>
                                                <th>Items</th>
                                                <th>Total</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sampleOrders.map((order) => (
                                                <tr key={order.id}>
                                                    <td className="order-id-cell">{order.id}</td>
                                                    <td>{order.date}</td>
                                                    <td>{order.items}</td>
                                                    <td className="order-total-cell">{order.total}</td>
                                                    <td>
                                                        <span className={`order-status-badge status-${order.status.toLowerCase()}`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Profile;
