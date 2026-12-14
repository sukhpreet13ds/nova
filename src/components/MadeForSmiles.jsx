import { FaStar } from 'react-icons/fa';

const reviews = [
    {
        id: 1,
        quote: '"The cutest desk companion."',
        body: 'The astronaut has a permanent spot on my desk. A little squeeze between tasks makes my day.',
        author: 'Maya · The desk collector',
    },
    {
        id: 2,
        quote: '"A gift they couldn’t put down."',
        body: 'The peach was an instant favourite. Such a fun little surprise for someone who loves cute things.',
        author: 'Alex · The thoughtful gifter',
    },
    {
        id: 3,
        quote: '"One is never enough."',
        body: 'I started with the ghost. Now I’m making room for a whole shelf of squishy personalities.',
        author: 'Sam · The squishy enthusiast',
    },
];

const MadeForSmiles = () => {
    return (
        <section className="smiles-section">
            <div className="container">
                <p className="eyebrow-text">LITTLE THINGS. LOVELY MOMENTS.</p>
                <h2 className="smiles-heading">MADE FOR SMILES</h2>
                <p className="smiles-subtext">A little joy, from the gift box to the everyday.</p>

                <div className="smiles-grid">
                    {reviews.map((review) => (
                        <div key={review.id} className="smiles-card">
                            <div className="smiles-stars" aria-label="5 out of 5 stars">
                                {[...Array(5)].map((_, idx) => (
                                    <FaStar key={idx} />
                                ))}
                            </div>
                            <h3 className="smiles-quote">{review.quote}</h3>
                            <p className="smiles-body">{review.body}</p>
                            <p className="smiles-author">{review.author}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MadeForSmiles;
