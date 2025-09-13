import React from 'react';

import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import FilterButtons from './components/FilterButtons';
import TodoStats from './components/TodoStats';
import './App.css';



function App() {
  return (
      <div className="app">
      <header className="app-header">
        <h1>Redux Toolkit Todo App</h1>
      </header>
      
      <main className="app-main">
        <TodoStats />
        <AddTodo />
        <FilterButtons />
        <TodoList />
      </main>
    </div>
  );
}

export default App;