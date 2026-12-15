import col1 from '../assets/detailMain.webp';
import col4 from '../assets/burgerMain.webp';
import newBG from '../assets/newBG.png';

const About = () => {
    return (
        <div className="about-wrapper">
            <section
                className="page-hero-banner"
                style={{ backgroundImage: `url(${newBG})` }}
            >
                <div className="page-hero-overlay" />
                <div className="container page-hero-content">
                    <h1 className="page-hero-title">About Us</h1>
                </div>
            </section>

            <section className="about-page">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-content">
                            <p className="eyebrow-text">OUR STORY</p>
                            <h2 className="about-heading">ABOUT NOVA</h2>
                            <p className="about-lead">Little Moments. Big Smiles. Endless Fun.</p>
                            <p className="about-text">
                                NOVA was born from a simple idea: everyday moments deserve a little more play. We believe happiness can be found in the smallest things, whether it's the satisfying squeeze of a soft squishy, a cute collectible sitting on your desk, or a thoughtful little gift that brings an unexpected smile.
                            </p>
                            <p className="about-text">
                                We curate a delightful collection of high-quality, ultra-soft squishies and collectible desk companions designed to bring comfort, creativity, and instant joy to kids, collectors, and gift-givers alike.
                            </p>

                            <h3 className="about-subheading">MORE THAN JUST TOYS</h3>
                            <p className="about-text">
                                At NOVA, we believe toys are more than just things to play with. They're little sources of happiness, stress-relieving companions, creative collectibles, and memorable gifts. Every product is selected with attention to its softness, quality, design, and the joy it brings.
                            </p>
                            <p className="about-text">
                                From adorable characters and satisfying slow-rise squishies to eye-catching collectibles, our collection is all about making ordinary moments feel a little more special.
                            </p>

                            <h3 className="about-subheading">QUALITY YOU CAN FEEL</h3>
                            <p className="about-text">
                                We care about what goes into every product we offer. That's why we focus on quality materials, ultra-soft textures, delightful designs, and careful packaging. Our aim is to make every NOVA experience just as exciting when the package arrives as it is when you discover your new favourite squishy.
                            </p>

                            <h3 className="about-subheading">MADE FOR EVERY KIND OF JOY</h3>
                            <p className="about-text">
                                Whether you're shopping for a little one, adding something special to your collection, decorating your workspace, or searching for a unique gift, NOVA has something to make you smile. We bring together fun, comfort, and collectibility in one playful destination, making it easier to find those little things that brighten your day.
                            </p>

                            <h3 className="about-subheading">OUR PROMISE</h3>
                            <p className="about-text">
                                Our mission is simple: to spread happiness, one squeeze at a time. We're here to make discovering fun, gifting meaningful, and collecting even more exciting. Because at NOVA, we believe life's little moments deserve a little more joy.
                            </p>
                            <p className="about-tagline">NOVA – Squeeze More Joy Into Every Day.</p>
                        </div>

                        <div className="about-images">
                            <div className="about-img-card">
                                <img src={col1} alt="NOVA Astronaut Squishy" />
                            </div>
                            <div className="about-img-card">
                                <img src={col4} alt="NOVA Unicorn Character Toy" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
