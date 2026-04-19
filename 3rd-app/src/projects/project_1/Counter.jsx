import React, {useState} from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
    const increment = () => {
        setCount(count + 1);
    }
    const decrement = () => {
        setCount(Math.max(count - 1, 0));
    }
    const reset = () => {
        setCount(0);
    }
    return (
        <div className='container d-flex justify-content-center align-items-center vh-100 flex-column'>
            <div className='bold fs-3 mb-2'>Counter: {count}</div>
            <div>
                <button className='btn btn-danger me-2' onClick={decrement}>
                    Decrement
                </button>
                <button className='btn btn-success' onClick={increment}>
                    Increment
                </button>
            </div>
            <button className='btn btn-warning mt-2' onClick={reset}>
                Reset
            </button>
        </div>
    )
}

export default Counter