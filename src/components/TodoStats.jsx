import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectTodoStats } from '../store/slices/todosSlice';
import { clearCompleted } from '../store/slices/todosSlice';

function TodoStats() {
  const stats = useSelector(selectTodoStats);
  const dispatch = useDispatch();
  
  return (
    <div className="todo-stats">
      <div className="stats-info">
        <span>Total: {stats.total}</span>
        <span>Active: {stats.active}</span>
        <span>Completed: {stats.completed}</span>
      </div>
      {stats.completed > 0 && (
        <button
          onClick={() => dispatch(clearCompleted())}
          className="clear-completed-btn"
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}

export default TodoStats;