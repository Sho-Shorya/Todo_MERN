import { useEffect, useState } from 'react';
import API from '../services/api';
import TodoForm from './TodoForm.jsx';
import { CheckCircle, Circle, Trash2 } from 'lucide-react';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await API.get('/todos');
      setTodos(res.data);
    } catch (err) {
      setError('Failed to load todos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleTodo = async (id, completed) => {
    try {
      const res = await API.put(`/todos/${id}`, { completed: !completed });
      setTodos(todos.map(t => t._id === id ? res.data : t));
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) return;
    
    try {
      await API.delete(`/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (err) {
      setError('Failed to delete todo');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {error}
        <button onClick={fetchTodos} className="ml-2 underline">Retry</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <TodoForm onAdd={(todo) => setTodos([...todos, todo])} />
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Todos</h2>
        {todos.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg">No todos yet. Add one above!</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {todos.map(todo => (
              <li key={todo._id} className="bg-white rounded-lg shadow-sm border p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 flex-1">
                  <button
                    onClick={() => toggleTodo(todo._id, todo.completed)}
                    className="text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    {todo.completed ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>
                  <div className="flex-1">
                    <span
                      className={`block text-left ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}
                    >
                      {todo.task}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(todo.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-500 hover:text-red-700 transition-colors p-1"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TodoList;