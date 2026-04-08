import React from 'react';
import Edit from './edit';
import DeleteProduct from './delete..jsx';

const Cards = ({ products, onEdit, onDelete }) => {
  return (
    <div className="cards">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.quantity}</td>
              <td>${product.price ? product.price.toFixed(2) : '0.00'}</td>
              <td>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <Edit onClick={() => onEdit(product.id)} />
                  <DeleteProduct onClick={() => onDelete(product.id)} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Cards;






