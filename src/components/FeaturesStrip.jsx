import icon1 from '../assets/1icon.png';
import icon2 from '../assets/2icon.png';
import icon3 from '../assets/3icon.png';
import icon4 from '../assets/4icon.png';
import icon5 from '../assets/5icon.png';
import icon6 from '../assets/6icon.png';

const features = [
    { id: 1, icon: icon1, label: 'PREMIUM\nQUALITY' },
    { id: 2, icon: icon2, label: 'TREND\nFOCUSED' },
    { id: 3, icon: icon3, label: 'JOY\nINSPIRED' },
    { id: 4, icon: icon4, label: 'SAFE\n& TRUSTED' },
    { id: 5, icon: icon5, label: 'BEAUTIFULLY\nPACKAGED' },
    { id: 6, icon: icon6, label: 'GLOBAL\nTRENDS' },
];

const FeaturesStrip = () => {
    return (
        <section className="features-section">
            <div className="features-grid container feature-container">
                {features.map((item) => (
                    <div key={item.id} className="feature-item">
                        <div className="feature-icon">
                            <img src={item.icon} alt={item.label.replace('\n', ' ')} />
                        </div>
                        <p className="feature-label">{item.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturesStrip;
