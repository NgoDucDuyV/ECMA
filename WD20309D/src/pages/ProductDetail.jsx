import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import CardProduct from "../component/CardProduct";

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    
    useEffect(() => {
        axios
            .get("http://localhost:3000/products")
            .then(({ data }) => {
                setRelatedProducts(data);
                // console.log(data);
            })
            .catch((err) => console.error("Lỗi lấy sản phẩm:", err));
        if (id) {
            axios.get(`http://localhost:3000/products/${id}`)
                .then(({ data }) => {
                    setProduct(data);
                })
                .catch(err => console.error("Lỗi lấy sản phẩm:", err));
        }
    }, [id]);

    return (
        <div className="container mt-4">
            {product && (
                <div className="row">
                <div className="col-md-6">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid rounded"
                    />
                </div>

                <div className="col-md-6">
                    <h2>{product.name}</h2>
                    <h4 className="text-danger mb-3">
                        Giá: {product.price.toLocaleString()} đ
                    </h4>
                    <p><strong>Số lượng:</strong> {product.quantity}</p>
                    <p><strong>Đánh giá:</strong> {product.rating} ⭐</p>
                    <p>{product.description}</p>
                    <div className="d-flex gap-2">
                        <button className="btn btn-success">Mua ngay</button>
                        <button className="btn btn-primary">Thêm vào giỏ hàng</button>
                    </div>
                </div>
            </div>
            )}

            {relatedProducts.length > 0 && (
                <div className="mt-5">
                    <h4>Sản phẩm gợi ý</h4>
                    <div className="row">
                        {relatedProducts
                            .filter(item => item.categoryId === product.categoryId) // lọc cùng danh mục
                            .map(item => (
                                <CardProduct key={item.id} product={item} />
                            ))
                        }
                    </div>
                </div>
            )}

        </div>
    );
}

export default ProductDetail;
