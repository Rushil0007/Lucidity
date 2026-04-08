import server from '../data/.json';
import React, { useState, useEffect } from 'react';
const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data from the server
        setTimeout(() => {
            setProducts(server.products);
            setLoading(false);
        },1000);
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    } else {
        return (
            <div></div>
        );
    }
}

export default Dashboard;
