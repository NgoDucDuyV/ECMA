import React from 'react'

const Product = (props) => {
    console.log(props);
    return (
        <>
        <div className='d-flex'>
            <div className="card" style={{width: '18rem'}}>
                <img src={props.image }  className="card-img-top" alt="..." />
                <div className="card-body">
                        <h5 className="card-title">{ props.name}</h5>
                        <p className="card-text">giá bán{ props.price }</p>
                        <p className="card-text">{props.category}</p>
                <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        </div>
        </>
    )
}

export default Product 
