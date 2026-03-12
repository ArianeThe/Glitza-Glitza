import React from 'react';

const EditImageForm = ({ data, onChange, onSave, onCancel }) => {
    return (
        <div className="image-edit">
            <input
                type="text"
                value={data.url}
                onChange={(e) => onChange({ ...data, url: e.target.value })}
            />
            <input
                type="text"
                value={data.alt}
                onChange={(e) => onChange({ ...data, alt: e.target.value })}
            />
            <button onClick={onSave}>Save</button>
            <button onClick={onCancel} className="btn-cancel">
                Cancel
            </button>
        </div>
    );
};

export default EditImageForm;
