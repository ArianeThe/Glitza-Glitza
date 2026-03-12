import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../css/CentralSlogan.css';

const CentralSlogan = () => {
    const { t } = useLanguage();
    
    return (
        <section className="central-slogan section-lg">
            <div className="slogan-background">
                <div className="slogan-circle slogan-circle-1"></div>
                <div className="slogan-circle slogan-circle-2"></div>
                <div className="slogan-circle slogan-circle-3"></div>
            </div>
            <div className="container">
                <div className="slogan-content">
                    <h2 className="slogan-text">
                        {t('centralSlogan.text')}
                        <br />
                        <span className="gradient-text">{t('centralSlogan.highlight')}</span>
                    </h2>
                    <p className="slogan-subtitle">
                        {t('centralSlogan.subtitle')}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CentralSlogan;
