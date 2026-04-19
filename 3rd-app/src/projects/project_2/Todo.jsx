import React, {useState} from 'react'
import todoData from './todoData'

const Todo = () => {
    const [todos, setTodos] = useState(todoData);
    const [addTodo, setAddTodo] = useState('');
    const removeItem = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    }

    const removeAll = () => {
        setTodos([]);
    }
    
    const addItem = () => {
        if(addTodo.trim() === '') return;
       
        const newItem = {
            id: Date.now(),
            text: addTodo
        }
        setTodos([...todos, newItem]);
        setAddTodo('');
    }

    return (
        <div className='container mt-5'>
            <h1 className='text-center mb-5'> Todo App </h1>
            <div className='d-flex flex-column align-items-center justify-content-center mb-2'>
                <input type="text" className='form-control' placeholder='Add a new todo...' 
                onChange={(e)=>{setAddTodo(e.target.value)}} value={addTodo} /> 
                <button className='btn btn-primary mt-2 w-100' onClick={addItem}>
                    Add
                </button>
            </div>
            <div className='d-flex flex-column align-items-center justify-content-center gap-3'>
            {
                todos.map((item) => {
                    return <div key={item.id} className='card w-100'>
                        <div className='card-body d-flex align-items-center justify-content-between'>
                            {item.text}
                            <button className='btn btn-danger btn-sm ms-2' onClick={() => removeItem(item.id)}>
                                Delete
                            </button>
                            
                        </div>
                    </div>
                })
            }
            {todos.length > 0 && (
                <button className='btn btn-danger mt-3' onClick={removeAll}> 
                    Delete All 
                </button>
            )}
            </div>
        </div>
    )
}

export default Todo