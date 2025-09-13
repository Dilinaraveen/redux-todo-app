import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredTodos } from '../store/slices/todosSlice';
import TodoItem from './TodoItem';

function TodoList() {
  const filteredTodos = useSelector(selectFilteredTodos);
  
  if (filteredTodos.length === 0) {
    return (
      <div className="empty-state">
        <p>No todos found</p>
      </div>
    );
  }
  
  return (
    <div className="todo-list">
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default TodoList;