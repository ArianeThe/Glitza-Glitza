import React, { useState, useEffect } from 'react';
import '../css/ProductShowcase.css';
import { useLanguage } from '../../context/LanguageContext';

const DEFAULT_IMAGES = [
    { id: 1, url: '/glitza_glitza_01.png', alt: 'Glitza Product 1' },
    { id: 2, url: '/glitza_glitza_02.png', alt: 'Glitza Product 2' },
    { id: 3, url: '/glitza_glitza_03.png', alt: 'Glitza Product 3' },
];

const ProductShowcase = () => {
    const { t } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [images, setImages] = useState(() => {
        const saved = localStorage.getItem('productShowcaseImages');
        return saved ? JSON.parse(saved) : DEFAULT_IMAGES;
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [images.length]);

    const goToSlide = (index) => setCurrentIndex(index);

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    if (images.length === 0) {
        return (
            <section className="product-showcase section-lg">
                <div className="container">
                    <h2 className="showcase-title">
                        {t('productShowcase.title') || 'Experience the Magic'}
                    </h2>
                    <p style={{ textAlign: 'center', color: '#ffffff' }}>
                        {t('productShowcase.noImages') || 'No images yet. Add some via admin panel.'}
                    </p>
                </div>
            </section>
        );
    }

    const currentImage = images[currentIndex];

    return (
        <section className="product-showcase section-lg">
            <div className="showcase-background">
                <div className="showcase-gradient"></div>
            </div>
            <div className="container">
                <h2 className="showcase-title">
                    {t('productShowcase.title') || 'Experience the Magic'}
                </h2>
                <div className="showcase-content">
                    <div className="carousel-container">
                        {/* Main Image */}
                        <div className="carousel-main">
                            <img
                                src={currentImage.url}
                                alt={currentImage.alt}
                                className="carousel-image"
                                onError={(e) => {
                                    e.target.src = '/glitza_glitza_04.png';
                                }}
                            />
                            <div className="image-decoration decoration-1"></div>
                            <div className="image-decoration decoration-2"></div>
                            <div className="image-decoration decoration-3"></div>
                        </div>

                        {/* Navigation Buttons */}
                        <button
                            className="carousel-btn carousel-btn-prev"
                            onClick={goToPrevious}
                            aria-label="Previous image"
                        >
                            ←
                        </button>
                        <button
                            className="carousel-btn carousel-btn-next"
                            onClick={goToNext}
                            aria-label="Next image"
                        >
                            →
                        </button>

                        {/* Dots Navigation */}
                        <div className="carousel-dots">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    className={`carousel-dot ${
                                        index === currentIndex ? 'active' : ''
                                    }`}
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                ></button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
