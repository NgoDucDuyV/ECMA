import React, { useEffect, useState } from "react";
import axios from "axios";
import CardProduct from "../component/CardProduct";

function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:3000/products")
            .then((res) => setProducts(res.data))
            .catch((err) => console.error("Lỗi lấy dữ liệu:", err));
    }, []);

    const topCheap = products
    .slice()
    .sort((a, b) => a.price - b.price)
    .slice(0, 4);

    const topRated = products
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

    return (
        <div className="container mt-4">
            <h2 className="mb-3">Top 4 sản phẩm giá rẻ nhất</h2>
            <div className="row">
                {topCheap.length > 0 ? (
                    topCheap.map((item) => (
                        <CardProduct key={item.id} product={item} />
                    ))
                ) : (
                    <h3 className="text-center text-danger">Không có sản phẩm!</h3>
                )}
            </div>

            <h2 className="mb-3 mt-5">Top 4 sản phẩm đánh giá cao nhất</h2>
            <div className="row">
                {topRated.length > 0 ? (
                    topRated.map((item) => (
                        <CardProduct key={item.id} product={item} />
                    ))
                ) : (
                    <h3 className="text-center text-danger">Không có sản phẩm!</h3>
                )}
            </div>
        </div>
    );
}

export default Home;
