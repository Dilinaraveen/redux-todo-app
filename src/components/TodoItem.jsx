import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../store/slices/todosSlice';

function TodoItem({ todo }) {
  const dispatch = useDispatch();
  
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch(toggleTodo(todo.id))}
        className="todo-checkbox"
      />
      <span className="todo-text">
        {todo.text}
      </span>
      <button
        onClick={() => dispatch(deleteTodo(todo.id))}
        className="delete-btn"
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;