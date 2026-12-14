import { FiChevronRight } from 'react-icons/fi';
import fav1 from '../assets/fav1.png';
import fav2 from '../assets/fav2.png';
import fav3 from '../assets/fav3.png';
import fav4 from '../assets/fav4.png';
import fav5 from '../assets/fav5.png';

const popularItems = [
    { id: 1, title: 'GHOST SQUISHY', image: fav1 },
    { id: 2, title: 'PEACH SQUISHY', image: fav2 },
    { id: 3, title: 'CAT PAW SQUISHY', image: fav3 },
    { id: 4, title: 'DONUT SQUISHY', image: fav4 },
    { id: 5, title: 'CLOUD SQUISHY', image: fav5 },
];

const PopularCollection = () => {
    return (
        <section id="popular-collection" className="collection-section popular-section">
            <div className="container">
                <div className="section-heading-wrap">
                    <span className="heading-line" />
                    <h2 className="section-heading">POPULAR COLLECTION</h2>
                    <span className="heading-line" />
                </div>

                <div className="collection-grid">
                    {popularItems.map((item) => (
                        <a key={item.id} href={`#popular-${item.id}`} className="collection-card">
                            <div className="collection-img-box">
                                <img src={item.image} alt={item.title} />
                            </div>
                            <div className="collection-label-pill">
                                <span>{item.title}</span>
                                <FiChevronRight className="pill-arrow" />
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularCollection;
