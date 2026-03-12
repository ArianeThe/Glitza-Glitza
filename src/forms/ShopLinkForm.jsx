import React from 'react';
import './ShopLinkForm.css';

const ShopLinkForm = ({ value, onChange, onSave, onCancel, buttonText = 'Save' }) => {
    return (
        <div className="shop-link-form">
            <div className="form-group">
                <label htmlFor="shop-url">Shop URL:</label>
                <input
                    id="shop-url"
                    type="url"
                    placeholder="https://www.etsy.com/shop/..."
                    value={value.url}
                    onChange={(e) => onChange({ ...value, url: e.target.value })}
                />
            </div>
            <div className="form-group">
                <label htmlFor="shop-text">Button Text:</label>
                <input
                    id="shop-text"
                    type="text"
                    placeholder="Visit our Etsy Shop"
                    value={value.text}
                    onChange={(e) => onChange({ ...value, text: e.target.value })}
                />
            </div>
            <div className="form-actions">
                <button onClick={onSave} className="btn-save">{buttonText}</button>
                {onCancel && (
                    <button onClick={onCancel} className="btn-cancel">Cancel</button>
                )}
            </div>
        </div>
    );
};

export default ShopLinkForm;
