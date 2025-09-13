import { createSlice } from '@reduxjs/toolkit';

// Initial state for todos
const initialState = {
  items: [
    { id: 1, text: 'Learn Redux Toolkit', completed: false },
    { id: 2, text: 'Build a Todo App', completed: true },
    { id: 3, text: 'Sample Task', completed: false }
  ],
  filter: 'all' // all, active, completed
};

// Create slice (combines actions + reducers)
const todosSlice = createSlice({
  name: 'todos', // Used for action type prefixes
  initialState,
  reducers: {
    // Add new todo
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload,
        completed: false
      });
    },
    
    // Toggle todo completion
    toggleTodo: (state, action) => {
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    
    // Delete todo
    deleteTodo: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    
    // Set filter
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    
    // Clear completed todos
    clearCompleted: (state) => {
      state.items = state.items.filter(item => !item.completed);
    }
  }
});

// Export actions (auto-generated)
export const { 
  addTodo, 
  toggleTodo, 
  deleteTodo, 
  setFilter, 
  clearCompleted 
} = todosSlice.actions;

// Export reducer
export default todosSlice.reducer;


// Selectors - functions to extract data from state
export const selectAllTodos = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;

export const selectFilteredTodos = (state) => {
  const todos = selectAllTodos(state);
  const filter = selectFilter(state);
  
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    default:
      return todos;
  }
};

export const selectTodoStats = (state) => {
  const todos = selectAllTodos(state);
  return {
    total: todos.length,
    active: todos.filter(todo => !todo.completed).length,
    completed: todos.filter(todo => todo.completed).length
  };
};