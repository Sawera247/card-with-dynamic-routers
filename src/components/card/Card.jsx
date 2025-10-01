import React from 'react'
import { Link } from 'react-router-dom'
import './card.css'

const Card = ({ product }) => {

    if (!product) return null;
    if (product.title.toLowerCase().includes('gold')) return null;

    return (
        <Link to={`/product/${product.id}`} className='card'>
            <img src={product.image} alt={product.image} />
            <h3>{product.title}</h3>
            <div className="inline">
                <h4>${product.price}</h4>
                <button>Add to cart</button>
            </div>
        </Link>
    )
}

export default Card