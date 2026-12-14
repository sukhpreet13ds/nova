import bo1 from '../assets/bo1.png';
import bo2 from '../assets/bo2.png';
import bo3 from '../assets/bo3.png';

const deliveryItems = [
    {
        id: 1,
        icon: bo1,
        title: 'Delivery, your way',
        subtitle: 'See available options at checkout.',
    },
    {
        id: 2,
        icon: bo2,
        title: 'A little help, anytime',
        subtitle: 'Find answers in our help centre.',
    },
    {
        id: 3,
        icon: bo3,
        title: 'Ready to make their day',
        subtitle: 'Explore thoughtful little gifts.',
    },
];

const DeliveryStrip = () => {
    return (
        <section className="delivery-strip">
            <div className="container delivery-grid">
                {deliveryItems.map((item) => (
                    <div key={item.id} className="delivery-item">
                        <img src={item.icon} alt={item.title} className="delivery-icon" />
                        <div className="delivery-text">
                            <h3 className="delivery-title">{item.title}</h3>
                            <p className="delivery-subtitle">{item.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default DeliveryStrip;
