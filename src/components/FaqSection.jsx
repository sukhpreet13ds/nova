import { useState } from 'react';
import { FiArrowRight, FiPlus, FiMinus } from 'react-icons/fi';
import { Link } from 'react-router-dom';
const faqs = [
    {
        id: 1,
        question: 'How do I choose my squishy?',
        answer:
            'Start with a character you love, then choose your size. Explore mini desk buddies, playful originals and jumbo favourites.',
    },
    {
        id: 2,
        question: 'Where can I find delivery information?',
        answer:
            'Standard and express delivery options are shown at checkout based on your location, with full tracking included.',
    },
    {
        id: 3,
        question: 'How do I care for my squishy?',
        answer:
            'Keep your squishy clean with a soft damp cloth and store it away from direct heat or sharp objects.',
    },
    {
        id: 4,
        question: 'Can I send a toy as a gift?',
        answer:
            'Yes! Every NOVA order arrives in gift-ready packaging, and you can add a personal note at checkout.',
    },
];

const FaqSection = () => {
    const [openId, setOpenId] = useState(1);

    const toggleFaq = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section id="faq" className="faq-section">
            <div className="container faq-container">
                <div className="faq-left">
                    <p className="eyebrow-text">A LITTLE HELP</p>
                    <h2 className="faq-heading">
                        GOOD QUESTIONS.
                        <br />
                        SIMPLE ANSWERS.
                    </h2>
                    <p className="faq-subtext">
                        Everything you need to find
                        <br />
                        your next little pick-me-up.
                    </p>
                    <Link to="#help" className="faq-help-link">
                        Visit the help centre <FiArrowRight />
                    </Link>
                </div>

                <div className="faq-right">
                    {faqs.map((item) => {
                        const isOpen = openId === item.id;
                        return (
                            <div key={item.id} className="faq-item">
                                <button
                                    type="button"
                                    className="faq-question-btn"
                                    onClick={() => toggleFaq(item.id)}
                                    aria-expanded={isOpen}
                                >
                                    <span>{item.question}</span>
                                    {isOpen ? <FiMinus color='#EDCF80'/> : <FiPlus color='#EDCF80'/>}
                                </button>
                                {isOpen && <p className="faq-answer">{item.answer}</p>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
