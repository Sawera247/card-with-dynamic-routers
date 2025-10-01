import React from 'react'
import { Link, useParams } from 'react-router-dom';
import fetching from '../hook/fetching';
import './pd.css'

const ProductDetail = () => {

    const { id } = useParams()
    const product = fetching(`https://fakestoreapi.com/products/${id}`);
    if(!product) return <p>Loading...</p>

    return (
        <div>
        <Link to={'/'} className='back'><i className="fa-solid fa-arrow-right fa-rotate-180"></i></Link>
        <div className="detail">
            <img src={product.image} alt={product.title} />
            <div>
                <h1>{product.title}</h1>
                <p>{product.description}</p>
                <div className="inline">
                    <h4>${product.price}</h4>
                    <button>Add to cart</button>
                </div>
            </div>
        </div>
        </div>
    )
}

export default ProductDetail