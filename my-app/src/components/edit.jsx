import React from 'react';

const Edit = ({ onClick }) => {
    return (
        <button 
            style={{ backgroundColor: '#ffc107', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
            onClick={onClick}
        >
            Edit
        </button>
    );
}

export default Edit;

