import React, { useState, useEffect } from 'react';
import { AddImageForm, UploadImageForm, EditImageForm, ImageDisplay, ShopLinkForm } from '../../forms';
import '../css/AdminPanel.css';

const DEFAULT_IMAGES = [
    { id: 1, url: '/glitza_glitza_01.png', alt: 'Glitza Product 1' },
    { id: 2, url: '/glitza_glitza_02.png', alt: 'Glitza Product 2' },
    { id: 3, url: '/glitza_glitza_03.png', alt: 'Glitza Product 3' },
];

const DEFAULT_SHOP_LINK = {
    url: 'https://www.etsy.com/shop/DTglitzaglitza',
    text: 'Visit our Etsy Shop',
};

const AdminPanel = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [images, setImages] = useState(() => {
        const saved = localStorage.getItem('productShowcaseImages');
        return saved ? JSON.parse(saved) : DEFAULT_IMAGES;
    });
    const [newImage, setNewImage] = useState({ url: '', alt: '' });
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({ url: '', alt: '' });
    const [uploadProgress, setUploadProgress] = useState('');
    const [shopLink, setShopLink] = useState(() => {
        const saved = localStorage.getItem('shopLink');
        return saved ? JSON.parse(saved) : DEFAULT_SHOP_LINK;
    });
    const [editingShopLink, setEditingShopLink] = useState(false);
    const [shopLinkData, setShopLinkData] = useState(shopLink);

    const ADMIN_PASSWORD = 'glitza2024'; // Simple password - change as needed

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setPassword('');
        } else {
            alert('Incorrect password');
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setIsOpen(false);
        setPassword('');
    };

    const handleAddImage = (e) => {
        e.preventDefault();
        if (!newImage.url.trim()) {
            alert('Please enter an image URL');
            return;
        }
        const image = {
            id: Date.now(),
            url: newImage.url,
            alt: newImage.alt || 'Glitza Product',
        };
        const updatedImages = [...images, image];
        setImages(updatedImages);
        localStorage.setItem('productShowcaseImages', JSON.stringify(updatedImages));
        setNewImage({ url: '', alt: '' });
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Check if file is an image
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        // Check file size (limit to 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            const base64 = event.target?.result;
            if (typeof base64 === 'string') {
                const image = {
                    id: Date.now(),
                    url: base64,
                    alt: file.name.replace(/\.[^/.]+$/, '') || 'Glitza Product',
                };
                const updatedImages = [...images, image];
                setImages(updatedImages);
                localStorage.setItem('productShowcaseImages', JSON.stringify(updatedImages));
                setUploadProgress('');
                // Reset file input
                e.target.value = '';
            }
        };
        reader.onerror = () => {
            alert('Error reading file');
            setUploadProgress('');
        };
        reader.onprogress = (event) => {
            if (event.lengthComputable) {
                const progress = Math.round((event.loaded / event.total) * 100);
                setUploadProgress(`Uploading... ${progress}%`);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleDeleteImage = (id) => {
        if (window.confirm('Delete this image?')) {
            const updatedImages = images.filter((img) => img.id !== id);
            setImages(updatedImages);
            localStorage.setItem('productShowcaseImages', JSON.stringify(updatedImages));
        }
    };

    const handleEditStart = (image) => {
        setEditingId(image.id);
        setEditData({ url: image.url, alt: image.alt });
    };

    const handleEditSave = () => {
        const updatedImages = images.map((img) =>
            img.id === editingId ? { ...img, ...editData } : img
        );
        setImages(updatedImages);
        localStorage.setItem('productShowcaseImages', JSON.stringify(updatedImages));
        setEditingId(null);
    };

    const handleReset = () => {
        if (window.confirm('Reset to default images?')) {
            setImages(DEFAULT_IMAGES);
            localStorage.setItem('productShowcaseImages', JSON.stringify(DEFAULT_IMAGES));
        }
    };

    const handleShopLinkSave = () => {
        if (!shopLinkData.url.trim()) {
            alert('Please enter a valid URL');
            return;
        }
        if (!shopLinkData.text.trim()) {
            alert('Please enter button text');
            return;
        }
        setShopLink(shopLinkData);
        localStorage.setItem('shopLink', JSON.stringify(shopLinkData));
        setEditingShopLink(false);
    };

    const handleShopLinkCancel = () => {
        setShopLinkData(shopLink);
        setEditingShopLink(false);
    };

    return (
        <>
            {/* Admin Toggle Button */}
            <button
                className="admin-toggle"
                onClick={() => setIsOpen(!isOpen)}
                title="Admin Panel"
            >
                ⚙️
            </button>

            {/* Admin Panel Modal */}
            {isOpen && (
                <div className="admin-overlay" onClick={() => setIsOpen(false)}>
                    <div className="admin-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="admin-header">
                            <h3>Admin Panel</h3>
                            <button
                                className="admin-close"
                                onClick={() => setIsOpen(false)}
                            >
                                ×
                            </button>
                        </div>

                        {!isAuthenticated ? (
                            <div className="admin-login">
                                <form onSubmit={handleLogin}>
                                    <input
                                        type="password"
                                        placeholder="Enter admin password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        autoFocus
                                    />
                                    <button type="submit">Login</button>
                                </form>
                            </div>
                        ) : (
                            <div className="admin-content">
                                {/* Shop Link Configuration */}
                                <div className="admin-section">
                                    <h4>Shop Link</h4>
                                    {editingShopLink ? (
                                        <ShopLinkForm
                                            value={shopLinkData}
                                            onChange={setShopLinkData}
                                            onSave={handleShopLinkSave}
                                            onCancel={handleShopLinkCancel}
                                            buttonText="Save Shop Link"
                                        />
                                    ) : (
                                        <div className="shop-link-display">
                                            <p><strong>URL:</strong> {shopLink.url}</p>
                                            <p><strong>Button Text:</strong> {shopLink.text}</p>
                                            <button onClick={() => {
                                                setShopLinkData(shopLink);
                                                setEditingShopLink(true);
                                            }} className="btn-edit">
                                                Edit Shop Link
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Add New Image via URL */}
                                <div className="admin-section">
                                    <h4>Add New Image</h4>
                                    <AddImageForm
                                        value={newImage}
                                        onChange={setNewImage}
                                        onSubmit={handleAddImage}
                                        buttonText="Add from URL"
                                    />
                                </div>

                                {/* Upload Image from Computer */}
                                <div className="admin-section">
                                    <h4>Upload from Computer</h4>
                                    <UploadImageForm
                                        onUpload={handleFileUpload}
                                        uploadProgress={uploadProgress}
                                    />
                                </div>

                                {/* Images List */}
                                <div className="admin-section">
                                    <h4>Current Images ({images.length})</h4>
                                    <div className="images-list">
                                        {images.map((img) => (
                                            <div key={img.id} className="image-item">
                                                {editingId === img.id ? (
                                                    <EditImageForm
                                                        data={editData}
                                                        onChange={setEditData}
                                                        onSave={handleEditSave}
                                                        onCancel={() => setEditingId(null)}
                                                    />
                                                ) : (
                                                    <ImageDisplay
                                                        image={img}
                                                        onEdit={handleEditStart}
                                                        onDelete={handleDeleteImage}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="admin-section">
                                    <button onClick={handleReset} className="btn-reset">
                                        Reset to Default Images
                                    </button>
                                </div>

                                <button onClick={handleLogout} className="btn-logout">
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default AdminPanel;
