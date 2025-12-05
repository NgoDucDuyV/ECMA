// src/pages/Product.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import CardProduct from "../component/CardProduct";
import { useOutletContext } from "react-router-dom";


function Product() {
    const { search , Setsearch } = useOutletContext();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [categoryId, setCategoryId] = useState("");
    useEffect(() => {
        axios.get("http://localhost:3000/products")
        .then((res) => setProducts(res.data))
        .catch(err => console.error(err));

        axios.get("http://localhost:3000/categories")
        .then((res) => setCategories(res.data))
        .catch(err => console.error(err));
    }, []);

    const filteredProducts = products.filter(item => {
        const matchName = item.name.toLowerCase().includes(search.toLowerCase());
        const matchCategory = categoryId ? item.categoryId === Number(categoryId) : true;
        return matchName && matchCategory;
    });

    return (
        <div>
        <div className="row mb-4">'
            <div className="col-md-4">
                <select className="form-control" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                    <option value="">-- Tất cả danh mục --</option>
                    {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select>
            </div>
        </div>

        <div className="row">
            {filteredProducts.length > 0 ? (
            filteredProducts.map(p => <CardProduct key={p.id} product={p} />)
            ) : (
            <h3 className="text-center text-danger">Không tìm thấy sản phẩm!</h3>
            )}
        </div>
        </div>
    );
    }

export default Product;
