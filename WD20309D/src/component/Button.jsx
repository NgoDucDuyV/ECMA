import React,{ useState } from "react"
const Button = () => {
    let [count, setcount] = useState(0);

    const tang = () => {
        setcount(count++);
    }
    const giam = () => {
        setcount(count--);
    }
    const reset = () => {
        setcount(0);
    }
    return (
        <>
            <h1 className=''>{ count }</h1>
        <button onClick={tang}>Tăng</button>
        <button onClick={giam}>giảm</button>
            <button onClick={reset}>reset</button>
        </>
    )
}

export default Button
