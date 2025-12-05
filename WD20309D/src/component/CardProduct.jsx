import React from 'react'
import { Link } from "react-router-dom";

const CardProduct = ({ product }) => {
    return (
        <>
            <div className="col-md-3 mb-4">
                <div className="card">
                    <img
                        src={product.image}
                        className="card-img-top"
                        alt={product.name}
                    />
                    <div className="card-body">
                        <h5 className="card-title">{product.name}</h5>
                        <p className="card-text">
                        Giá: {product.price.toLocaleString()} đ
                        </p>
                            <Link to={`/product/${product.id}`}>Xem chi tiết</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CardProduct
