import React from 'react';
import { AuthContext, AuthProvider } from './Context/authContext.jsx';
import { Login } from './Components/Login.jsx';
import Register from './Components/Register.jsx';
import TodoList from './Components/TodoList.jsx';
import Home from './pages/Home.jsx';
import { Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};
export default App