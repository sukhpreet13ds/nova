import { FiChevronRight } from 'react-icons/fi';
import col1 from '../assets/col1.png';
import col2 from '../assets/col2.png';
import col3 from '../assets/col3.png';
import col4 from '../assets/col4.png';
import col5 from '../assets/col5.png';
import { Link } from 'react-router-dom';
const collections = [
    { id: 1, title: 'SQUISHIES', image: col1 },
    { id: 2, title: 'GAMER TOYS', image: col2 },
    { id: 3, title: 'FOOD SQUISHIES', image: col4 },
    { id: 4, title: 'CHARACTER TOYS', image: col3 },
    { id: 5, title: 'JUMBO SQUISHIES', image: col5 },
];

const ShopByCollection = () => {
    return (
        <section id="collections" className="collection-section">
            <div className="container">
                <div className="section-heading-wrap">
                    <span className="heading-line" />
                    <h2 className="section-heading">SHOP BY COLLECTION</h2>
                    <span className="heading-line" />
                </div>

                <div className="collection-grid">
                    {collections.map((item) => (
                        <Link key={item.id} to={"/category"} className="collection-card">
                            <div className="collection-img-box">
                                <img src={item.image} alt={item.title} />
                            </div>
                            <div className="collection-label-pill">
                                <span>{item.title}</span>
                                <FiChevronRight className="pill-arrow" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShopByCollection;
