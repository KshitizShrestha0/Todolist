import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { completeTodo, removeTodo } from "../Todo/Todo.js";
import { NavLink, useNavigate } from "react-router-dom";

const Todos = () => {
  const todos = useSelector((state) => state.todo.posts);
  console.log(todos);
  const complete = todos.filter((item) => item.completed === true);
  console.log(complete);

  const dispatch = useDispatch();
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-6">
      <div className="max-w-7xl mx-auto">
        ```
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <h1 className="text-5xl font-extrabold text-white">Todo Dashboard</h1>

          <NavLink
            to="/"
            className="mt-4 md:mt-0 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl hover:scale-105 transition"
          >
            + Add Todo
          </NavLink>
        </div>
        {/* Two Containers */}
        <div className="grid gap-8">
          {/* Active Todos */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">
              📋 Active Tasks
            </h2>

            {todos?.length > 0 ? (
              <div className="space-y-4">
                {todos
                  .filter((todo) => !todo.completed)
                  .map((todo) => (
                    <div
                      key={todo.id}
                      className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 hover:scale-[1.02] transition-all"
                    >
                      <h3 className="text-white text-lg font-semibold mb-4">
                        {todo.tasks}
                      </h3>

                      <div className="flex gap-3">
                        <button
                          onClick={() => nav(`/Todos/${todo.id}`)}
                          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => dispatch(completeTodo(todo.id))}
                          className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white"
                        >
                          Complete
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl">📝</div>
                <p className="text-gray-300 mt-4">No Active Tasks</p>
              </div>
            )}
          </div>

          {/* Completed Todos */}
          <div className="bg-white/10 backdrop-blur-xl border border-green-400/20 rounded-3xl p-6 shadow-2xl">
            <h2 className="text-3xl font-bold text-green-400 mb-6">
              ✅ Completed Tasks
            </h2>

            {complete.length > 0 ? (
              <div className="space-y-4">
                {complete.map((item) => (
                  <div
                    key={item.id}
                    className="bg-green-500/10 border border-green-400/20 rounded-2xl p-5 hover:bg-green-500/20 transition-all"
                  >
                    <h3 className="text-white text-lg font-semibold line-through mb-4">
                      {item.tasks}
                    </h3>

                    <button
                      onClick={() => dispatch(removeTodo(item.id))}
                      className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl">🎉</div>
                <p className="text-gray-300 mt-4">No Completed Tasks Yet</p>
              </div>
            )}
          </div>
        </div>
        ```
      </div>
    </div>
  );
};

export default Todos;
