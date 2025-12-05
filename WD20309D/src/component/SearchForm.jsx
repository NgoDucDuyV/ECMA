import React, { useState } from "react";

function SearchForm({ onSearch }) {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(inputValue);
    };

    return (
        <form className="d-flex" onSubmit={handleSubmit}>
            <input
                type="text"
                className="form-control me-2"
                placeholder="Tìm kiếm sản phẩm..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="btn btn-outline-success">
                Search
            </button>
        </form>
    );
}

export default SearchForm;
