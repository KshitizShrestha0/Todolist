import React from "react";
import Todos from "./components/Todos";
import AddTodo from "./components/AddTodo";
import { Route, Routes } from "react-router-dom";


const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      
      <Routes>
        <Route path="/Todos" element={<Todos />} />
        <Route path="/Todos/:id" element={<AddTodo />} />
        <Route path="/" element={<AddTodo />} />
      </Routes>
    
    </div>
  );
};

export default App;
