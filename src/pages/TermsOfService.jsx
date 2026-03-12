import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../css/LegalPages.css';

const TermsOfService = () => {
    const { t } = useLanguage();

    return (
        <div className="legal-page">
            <div className="container">
                <div className="legal-content">
                    <h1>{t('termsOfService.title')}</h1>
                    
                    <section>
                        <h2>1. {t('termsOfService.sections.purpose.title')}</h2>
                        <p>{t('termsOfService.sections.purpose.content')}</p>
                    </section>

                    <section>
                        <h2>2. {t('termsOfService.sections.access.title')}</h2>
                        <p>{t('termsOfService.sections.access.content1')}</p>
                        <p>{t('termsOfService.sections.access.content2')}</p>
                    </section>

                    <section>
                        <h2>3. {t('termsOfService.sections.products.title')}</h2>
                        <ul>
                            <li>{t('termsOfService.sections.products.item1')}</li>
                            <li>{t('termsOfService.sections.products.item2')}</li>
                            <li>{t('termsOfService.sections.products.item3')}</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. {t('termsOfService.sections.userResponsibilities.title')}</h2>
                        <p>{t('termsOfService.sections.userResponsibilities.intro')}</p>
                        <ul>
                            <li>{t('termsOfService.sections.userResponsibilities.item1')}</li>
                            <li>{t('termsOfService.sections.userResponsibilities.item2')}</li>
                            <li>{t('termsOfService.sections.userResponsibilities.item3')}</li>
                        </ul>
                    </section>

                    <section>
                        <h2>5. {t('termsOfService.sections.intellectualProperty.title')}</h2>
                        <ul>
                            <li>{t('termsOfService.sections.intellectualProperty.item1')}</li>
                            <li>{t('termsOfService.sections.intellectualProperty.item2')}</li>
                        </ul>
                    </section>

                    <section>
                        <h2>6. {t('termsOfService.sections.personalData.title')}</h2>
                        <p>{t('termsOfService.sections.personalData.content')}</p>
                    </section>

                    <section>
                        <h2>7. {t('termsOfService.sections.externalLinks.title')}</h2>
                        <p>{t('termsOfService.sections.externalLinks.content')}</p>
                    </section>

                    <section>
                        <h2>8. {t('termsOfService.sections.liability.title')}</h2>
                        <ul>
                            <li>{t('termsOfService.sections.liability.item1')}</li>
                            <li>{t('termsOfService.sections.liability.item2')}</li>
                        </ul>
                    </section>

                    <section>
                        <h2>9. {t('termsOfService.sections.modifications.title')}</h2>
                        <p>{t('termsOfService.sections.modifications.content')}</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
