import React, { useState, useEffect } from 'react';
import '../css/Header.css';

const DEFAULT_SHOP_LINK = {
    url: 'https://www.etsy.com/shop/DTglitzaglitza',
    text: 'Visit our Shop',
};

const Header = () => {
    const [shopLink, setShopLink] = useState(DEFAULT_SHOP_LINK);

    useEffect(() => {
        const saved = localStorage.getItem('shopLink');
        if (saved) {
            try {
                setShopLink(JSON.parse(saved));
            } catch (e) {
                setShopLink(DEFAULT_SHOP_LINK);
            }
        }
    }, []);

    return (
        <header className="header">
            <div className="header-banner">
                <img src="/glitza_glitza_04.png" alt="Glitza Glitza Logo" className="banner-image" />
            </div>
            <div className="header-shop-link">
                <a href={shopLink.url} target="_blank" rel="noopener noreferrer" className="etsy-button">
                    {shopLink.text}
                </a>
            </div>
        </header>
    );
};

export default Header;
