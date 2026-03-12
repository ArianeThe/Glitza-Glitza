import React from 'react';
import '../css/LegalPages.css';

const PrivacyPolicy = () => {
    return (
        <div className="legal-page">
            <div className="container">
                <div className="legal-content">
                    <h1>Privacy Policy</h1>
                    
                    <section>
                        <h2>1. Introduction</h2>
                        <p>
                            Bienvenue sur le site Glitza Glitza, une marque queer féministe de vêtements artisanaux. 
                            La protection de vos données personnelles est une priorité. Cette politique de confidentialité 
                            explique quelles informations nous collectons, comment nous les utilisons et quels sont vos droits.
                        </p>
                    </section>

                    <section>
                        <h2>2. Données collectées</h2>
                        <p>Nous pouvons collecter les informations suivantes :</p>
                        <ul>
                            <li><strong>Données de navigation :</strong> adresse IP, type de navigateur, pages visitées.</li>
                            <li><strong>Données de contact :</strong> nom, adresse e‑mail, messages envoyés via le formulaire de contact.</li>
                            <li><strong>Données de commande (si applicable via Etsy ou autre plateforme) :</strong> informations nécessaires au traitement et à la livraison.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. Finalités de l'utilisation</h2>
                        <p>Vos données sont utilisées pour :</p>
                        <ul>
                            <li>Répondre à vos demandes via le formulaire de contact.</li>
                            <li>Améliorer l'expérience utilisateur sur le site.</li>
                            <li>Gérer les commandes et livraisons via nos partenaires (ex. Etsy).</li>
                            <li>Respecter nos obligations légales et fiscales.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>4. Partage des données</h2>
                        <p>
                            Nous ne vendons ni ne louons vos données. Vos informations peuvent être partagées uniquement avec :
                        </p>
                        <ul>
                            <li>Nos partenaires de vente (Etsy, Instagram, etc.).</li>
                            <li>Prestataires techniques (hébergement, maintenance).</li>
                            <li>Autorités légales si la loi l'exige.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>5. Conservation des données</h2>
                        <ul>
                            <li>Les données de contact sont conservées pendant 3 ans après le dernier échange.</li>
                            <li>Les données de commande sont conservées selon les obligations légales (ex. 10 ans pour la comptabilité).</li>
                            <li>Les données de navigation sont conservées de manière anonymisée à des fins statistiques.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>6. Vos droits (RGPD)</h2>
                        <p>
                            Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez de :
                        </p>
                        <ul>
                            <li>Droit d'accès, rectification et suppression de vos données.</li>
                            <li>Droit d'opposition au traitement.</li>
                            <li>Droit à la portabilité de vos données.</li>
                        </ul>
                        <p>
                            Pour exercer vos droits, contactez‑nous à : <a href="mailto:contact@glitzaglitza.com">contact@glitzaglitza.com</a>
                        </p>
                    </section>

                    <section>
                        <h2>7. Cookies</h2>
                        <p>Le site utilise des cookies pour :</p>
                        <ul>
                            <li>Améliorer la navigation.</li>
                            <li>Analyser l'audience (Google Analytics ou équivalent).</li>
                        </ul>
                        <p>Vous pouvez désactiver les cookies dans les paramètres de votre navigateur.</p>
                    </section>

                    <section>
                        <h2>8. Sécurité</h2>
                        <p>
                            Nous mettons en place des mesures techniques et organisationnelles pour protéger vos données 
                            contre la perte, l'accès non autorisé ou la divulgation.
                        </p>
                    </section>

                    <section>
                        <h2>9. Modifications</h2>
                        <p>
                            Cette politique peut être mise à jour. La version la plus récente sera toujours disponible 
                            sur cette page.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
