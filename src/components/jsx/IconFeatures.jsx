import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../css/IconFeatures.css';

const IconFeatures = () => {
    const { t } = useLanguage();
    
    const features = [
        {
            icon: '✨',
            title: t('features.items.0.title'),
            description: t('features.items.0.description'),
            color: 'var(--color-primary-pink)'
        },
        {
            icon: '🎨',
            title: t('features.items.1.title'),
            description: t('features.items.1.description'),
            color: 'var(--color-primary-purple)'
        },
        {
            icon: '🌈',
            title: t('features.items.2.title'),
            description: t('features.items.2.description'),
            color: 'var(--color-primary-blue)'
        }
    ];

    return (
        <section className="icon-features section">
            <div className="container">
                <h2 className="features-title gradient-text text-center">
                    {t('features.title')}
                </h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="feature-card"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div
                                className="feature-icon"
                                style={{ background: feature.color }}
                            >
                                {feature.icon}
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IconFeatures;
