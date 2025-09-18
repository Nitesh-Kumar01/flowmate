import React, { useState, useRef, useEffect } from 'react';
import { Plus, Check, X } from 'lucide-react';

const TodoList = ({
  themeClasses = {},
  todos = [],
  addTodo,
  toggleTodo,
  deleteTodo,
  newTodo,
  setNewTodo
}) => {
  const newTodoInputRef = useRef(null);

  // Keep focus on the new todo input
  useEffect(() => {
    if (newTodoInput_Ref.current) {
      newTodoInput_Ref.current.focus();
    }
  }, [newTodo]);


  return (
    <div className="p-6">
      <h2 className={`text-2xl font-bold mb-4 ${themeClasses.text} transition-colors duration-300`}>To-Do List</h2>
      <form onSubmit={addTodo} className="flex space-x-2 mb-4">
        <input
          type="text"
          ref={newTodoInputRef}
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new task..."
          className={`flex-1 p-3 rounded-xl outline-none ${themeClasses.input} transition-colors duration-300`}
        />
        <button type="submit" className="bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 transition-colors">
          <Plus className="w-6 h-6" />
        </button>
      </form>
      <div className="space-y-3">
        {todos.map(todo => (
          <div key={todo.id} className={`flex items-center justify-between p-4 rounded-2xl border ${themeClasses.cardBg} ${themeClasses.border} transition-colors duration-300 ${
            todo.completed ? 'opacity-60' : ''
          }`}>
            <div className="flex items-center space-x-4 flex-1">
              <button onClick={() => toggleTodo(todo.id)} className="flex-shrink-0">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  todo.completed ? 'bg-blue-500 border-blue-500' : themeClasses.border
                }`}>
                  {todo.completed && <Check className="w-4 h-4 text-white" />}
                </div>
              </button>
              <span className={`flex-1 ${themeClasses.text} transition-colors duration-300 ${todo.completed ? 'line-through' : ''}`}>
                {todo.text}
              </span>
              <span className="text-sm font-bold text-yellow-500">+{todo.points} pts</span>
            </div>
            <button onClick={() => deleteTodo(todo.id)} className={`text-sm text-red-500 hover:text-red-700 transition-colors p-2 rounded-full ${themeClasses.hover}`}>
              <X className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;

