import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../css/Manifesto.css';

const Manifesto = () => {
    const { t } = useLanguage();
    
    return (
        <section className="manifesto section">
            <div className="container">
                <div className="manifesto-content">
                    <h2 className="manifesto-title gradient-text-sunset">
                        {t('manifesto.title')}
                    </h2>
                    <div className="manifesto-text">
                        {t('manifesto.paragraphs').map((paragraph, index) => (
                            <p key={index} className="manifesto-paragraph">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                    <div className="manifesto-values">
                        {t('manifesto.values').map((value, index) => {
                            const emojis = ['🌟', '💫', '🎉', '✨'];
                            return (
                                <div key={index} className="value-item">
                                    <span className="value-emoji">{emojis[index]}</span>
                                    <span className="value-text">{value}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Manifesto;
