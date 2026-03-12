import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../css/Introduction.css';

const Introduction = () => {
    const { t } = useLanguage();

    return (
        <section className="introduction section">
            <div className="container">
                <div className="introduction-content">
                    <h2 className="introduction-title gradient-text-sunset">
                        {t('introduction.title')}
                    </h2>
                    <p className="introduction-text">
                        {t('introduction.text').split('\n').map((line, i) => (
                            <React.Fragment key={i}>
                                {line}
                                {i < t('introduction.text').split('\n').length - 1 && <br />}
                            </React.Fragment>
                        ))}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Introduction;
