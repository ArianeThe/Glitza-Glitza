import React from 'react';

const ImageDisplay = ({ image, onEdit, onDelete }) => {
    return (
        <div className="image-display">
            <div className="image-preview">
                <img
                    src={image.url}
                    alt={image.alt}
                    onError={(e) => {
                        e.target.src = '/glitza_glitza_04.png';
                    }}
                />
            </div>
            <div className="image-info">
                <p className="image-url">{image.url}</p>
                <p className="image-alt">{image.alt}</p>
            </div>
            <div className="image-actions">
                <button
                    onClick={() => onEdit(image)}
                    className="btn-edit"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(image.id)}
                    className="btn-delete"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default ImageDisplay;
