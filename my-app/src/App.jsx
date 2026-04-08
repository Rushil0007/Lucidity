import { useState } from 'react'
import './App.css'
import Cards from './components/cards.jsx'
import serverData from '../server/data.json';

function App() {
  const [products, setProducts] = useState(serverData);

  const handleDelete = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const handleEdit = (id) => {
    console.log('Edit product:', id);
    // You can implement more logic here, like opening a modal.
    alert('Edit functionality for product ' + id);
  };

  return (
    <div className="App">
      <h1>Inventory Management</h1>
      <Cards 
        products={products} 
        onDelete={handleDelete} 
        onEdit={handleEdit} 
      />
    </div>
  );
}

export default App
