import React, { useContext } from 'react';
import { AuthContext } from '../Context/authContext.jsx';
import TodoList from '../Components/TodoList.jsx';
import Navigation from '../Components/Navigation.jsx';
import { Link } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';

const Home = () => {
  const { token } = useContext(AuthContext);

  return (
    <div className='min-h-screen bg-gray-50'>
      <Navigation />
      {token ? (
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Your Todo App</h1>
            <p className="text-gray-600">Stay organized and get things done</p>
          </div>
          <TodoList />
        </div>
      ) : (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="mb-6">
              <CheckSquare className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Todo App</h1>
              <p className="text-gray-600">Organize your tasks and boost your productivity</p>
            </div>
            <div className="space-y-3">
              <Link
                to="/login"
                className="block w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block w-full bg-white text-indigo-600 border border-indigo-600 py-3 px-4 rounded-lg hover:bg-indigo-50 transition-colors font-medium"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;