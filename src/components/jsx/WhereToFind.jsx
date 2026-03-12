import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../css/WhereToFind.css';

const WhereToFind = () => {
    const { t } = useLanguage();
    
    const icons = ['🧸', '🎨', '🛒', '🏬'];
    const locations = t('whereToFind.locations').map((location, index) => ({
        ...location,
        icon: icons[index]
    }));

    return (
        <section className="where-to-find section">
            <div className="container">
                <h2 className="wtf-title gradient-text-sunset text-center">
                    {t('whereToFind.title')}
                </h2>
                <p className="wtf-subtitle text-center">
                    {t('whereToFind.subtitle')}
                </p>
                <div className="locations-grid">
                    {locations.map((location, index) => (
                        <div
                            key={index}
                            className="location-card"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="location-icon">{location.icon}</div>
                            <h3 className="location-name">{location.name}</h3>
                            <p className="location-description">{location.description}</p>
                        </div>
                    ))}
                </div>
                <div className="wtf-cta">
                    <button className="btn btn-secondary">{t('whereToFind.button')}</button>
                </div>
            </div>
        </section>
    );
};

export default WhereToFind;
