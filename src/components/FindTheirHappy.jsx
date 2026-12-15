import { FiArrowRight } from 'react-icons/fi';
import col2 from '../assets/col2.png';
import col3 from '../assets/col3.png';
import { Link } from 'react-router-dom';
const happyCards = [
    {
        id: 1,
        title: 'For the gamer',
        description: 'Level up their desk with a playful little sidekick.',
        linkText: 'Shop gamer toys',
        image: col2,
        variant: 'gamer',
    },
    {
        id: 2,
        title: 'For the dreamer',
        description: 'A little magic for their everyday adventures.',
        linkText: 'Shop character toys',
        image: col3,
        variant: 'dreamer',
    },
];

const FindTheirHappy = () => {
    return (
        <section className="happy-section">
            <div className="container">
                <p className="eyebrow-text">GOOD GIFTS. GREAT REACTIONS.</p>
                <h2 className="happy-heading">FIND THEIR KIND OF HAPPY</h2>

                <div className="happy-grid">
                    {happyCards.map((card) => (
                        <Link
                            key={card.id}
                            to={`#happy-${card.variant}`}
                            className={`happy-card happy-card-${card.variant}`}
                        >
                            <div className="happy-card-content">
                                <h3 className="happy-card-title">{card.title}</h3>
                                <p className="happy-card-desc">{card.description}</p>
                                <span className="happy-card-link">
                                    {card.linkText} <FiArrowRight />
                                </span>
                            </div>
                            <div className="happy-card-img">
                                <img src={card.image} alt={card.title} />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FindTheirHappy;
