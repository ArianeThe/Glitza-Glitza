import React from 'react';

const UploadImageForm = ({ onUpload, uploadProgress }) => {
    return (
        <div className="upload-zone">
            <input
                type="file"
                accept="image/*"
                onChange={onUpload}
                id="file-upload"
                className="file-input"
            />
            <label htmlFor="file-upload" className="upload-label">
                <span className="upload-icon">📁</span>
                <span className="upload-text">
                    Click to select or drag & drop
                </span>
                <span className="upload-hint">
                    PNG, JPG, GIF (max 5MB)
                </span>
            </label>
            {uploadProgress && (
                <p className="upload-progress">{uploadProgress}</p>
            )}
        </div>
    );
};

export default UploadImageForm;
