import React from 'react';

const AddImageForm = ({ onSubmit, value, onChange, placeholder, buttonText }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder={placeholder || 'Image URL'}
                value={value.url || ''}
                onChange={(e) => onChange({ ...value, url: e.target.value })}
            />
            <input
                type="text"
                placeholder="Alt text (optional)"
                value={value.alt || ''}
                onChange={(e) => onChange({ ...value, alt: e.target.value })}
            />
            <button type="submit">{buttonText || 'Add Image'}</button>
        </form>
    );
};

export default AddImageForm;
