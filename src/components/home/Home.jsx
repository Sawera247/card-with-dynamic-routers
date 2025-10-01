import React from 'react'
import Card from '../card/Card';
import fetching from '../hook/fetching';
import './home.css'

const Home = () => {
    
    const products = fetching('https://fakestoreapi.com/products');
    if(!products) return <p>Loading...</p>

    return (
        <div className="main">
            <h1>All Products</h1>
            <div className="container">
                {products.map(product => (
                    <Card key={product.id} product={product}/>
                ))}
            </div>
        </div>
    )
}

export default Home