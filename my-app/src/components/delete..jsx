import React from 'react';

const DeleteProduct = ({ onClick }) => {
    return (
        <button 
            style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
            onClick={onClick}
        >
            Delete
        </button>
    );
};

export default DeleteProduct;




