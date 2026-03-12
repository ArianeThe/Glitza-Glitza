import React from 'react';
import '../css/Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3 className="footer-logo gradient-text">GLITZA GLITZA</h3>
                        <p className="footer-tagline">Sparkle Your World</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h4 className="footer-heading">Products</h4>
                            <ul className="footer-list">
                                <li><a href="#" className="footer-link">Glitter Tattoos</a></li>
                                <li><a href="#" className="footer-link">Body Art</a></li>
                                <li><a href="#" className="footer-link">Accessories</a></li>
                                <li><a href="#" className="footer-link">Gift Sets</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Company</h4>
                            <ul className="footer-list">
                                <li><a href="#" className="footer-link">About Us</a></li>
                                <li><a href="#" className="footer-link">Contact</a></li>
                                <li><a href="#" className="footer-link">Careers</a></li>
                                <li><a href="#" className="footer-link">Press</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Support</h4>
                            <ul className="footer-list">
                                <li><a href="#" className="footer-link">FAQ</a></li>
                                <li><a href="#" className="footer-link">Safety Info</a></li>
                                <li><a href="#" className="footer-link">Shipping</a></li>
                                <li><a href="#" className="footer-link">Returns</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Follow Us</h4>
                            <div className="social-links">
                                <a href="#" className="social-link">📘</a>
                                <a href="#" className="social-link">🐦</a>
                                <a href="#" className="social-link">📷</a>
                                <a href="#" className="social-link">▶️</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} <a href="https://clicknaccess.fr/" target="_blank" rel="noopener noreferrer" className="footer-bottom-link">Click ' N Access</a>. All rights reserved.
                    </p>
                    <div className="footer-bottom-links">
                        <a href="#" className="footer-bottom-link">Privacy Policy</a>
                        <a href="#" className="footer-bottom-link">Terms of Service</a>
                        <a href="#" className="footer-bottom-link">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
